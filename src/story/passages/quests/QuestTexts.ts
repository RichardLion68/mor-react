// Migrated from Twine passage "QuestTexts" (tags: nobr).
import {
  action,
  closeDialog,
  el,
  hovertip,
  html,
  image,
  include,
  link,
  popup,
  print,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';
import { net } from '../../lib/spy';
import { daysLeftOf, findOp, opActions } from '../../lib/spy-reports';
import { arc as spyderArc, motiveOf, trapStatus } from '../../lib/spy-spyder';

export const meta = { name: 'QuestTexts', tags: ['nobr'] };

export default function p_QuestTexts() {
  if (s.tutorial === 17002) {
    // the Spyder hunt (journal entry), see lib/spy-spyder.ts. Plain text like the other journal entries (no full-page wrapper).
    const a = spyderArc();
    if (!a || a.stage !== 'hunt') {
      html('<em>This is no longer open.</em>');
    } else {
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
    }
  }
  if (s.tutorial === 17001) {
    // spy network operation (journal entry), see lib/spy-reports.ts. Plain text like the other journal entries.
    const op = findOp(net().view);
    if (!op) {
      html('<em>This is no longer open.</em>');
    } else {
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
  }
  if (s.tutorial === 1) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h2>LOG</h2></center><hr>');
      t.checklog = true;
      for (t.chs of values(s.npc)) {
        text(' ');
        t.av1 = t.chs.actnpc;
        text(' ');
        t.av1 += 1;
        text(' ');
        t.av = 'av' + t.av1;
        text(' ');
        t.chs2 = s.npc2[t.av];
        text(' ');
        t.aff = false;
        text(' ');
        t.name = t.chs.girlname;
        text(' ');
        delete t.named;
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.health !== t.chs2.health) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>HEALTH:</strong> ');
                t.ch = t.chs.health;
                t.ch -= t.chs2.health;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.tempstamina !== t.chs2.tempstamina) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>STAM. POINTS:</strong> ');
                t.ch = t.chs.tempstamina;
                t.ch -= t.chs2.tempstamina;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.masterlove !== t.chs2.masterlove) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Affection:</strong> ');
                t.ch = t.chs.masterlove;
                t.ch -= t.chs2.masterlove;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.scarefactor !== t.chs2.scarefactor && t.chs.scarefactor >= 1) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Anger:</strong> ');
                t.ch = t.chs.scarefactor;
                t.ch -= t.chs2.scarefactor;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.respect !== t.chs2.respect) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Respect:</strong> ');
                t.ch = t.chs.respect;
                t.ch -= t.chs2.respect;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.afraid !== t.chs2.afraid) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Fear:</strong> ');
                t.ch = t.chs.afraid;
                t.ch -= t.chs2.afraid;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.happiness !== t.chs2.happiness) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Happiness:</strong> ');
                t.ch = t.chs.happiness;
                t.ch -= t.chs2.happiness;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.likesadist !== t.chs2.likesadist) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Corruption:</strong> ');
                t.ch = t.chs.likesadist;
                t.ch -= t.chs2.likesadist;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.lesbian !== t.chs2.lesbian) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Lesbian Devotion:</strong> ');
                t.ch = t.chs.lesbian;
                t.ch -= t.chs2.lesbian;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.aca !== t.chs2.aca) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Academics:</strong> ');
                t.ch = t.chs.aca;
                t.ch -= t.chs2.aca;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.tech !== t.chs2.tech) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Science:</strong> ');
                t.ch = t.chs.tech;
                t.ch -= t.chs2.tech;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.admin !== t.chs2.admin) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Administration:</strong> ');
                t.ch = t.chs.admin;
                t.ch -= t.chs2.admin;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.med !== t.chs2.med) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Medicine:</strong> ');
                t.ch = t.chs.med;
                t.ch -= t.chs2.med;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.discipline !== t.chs2.discipline) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Discipline:</strong> ');
                t.ch = t.chs.discipline;
                t.ch -= t.chs2.discipline;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.domestic !== t.chs2.domestic) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Domestic:</strong> ');
                t.ch = t.chs.domestic;
                t.ch -= t.chs2.domestic;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.acro !== t.chs2.acro) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Acrobatics:</strong> ');
                t.ch = t.chs.acro;
                t.ch -= t.chs2.acro;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.ranged !== t.chs2.ranged) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Ranged combat:</strong> ');
                t.ch = t.chs.ranged;
                t.ch -= t.chs2.ranged;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.melee !== t.chs2.melee) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Melee combat:</strong> ');
                t.ch = t.chs.melee;
                t.ch -= t.chs2.melee;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.dancing !== t.chs2.dancing) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Dancing:</strong> ');
                t.ch = t.chs.dancing;
                t.ch -= t.chs2.dancing;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.per !== t.chs2.per) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Performance:</strong> ');
                t.ch = t.chs.per;
                t.ch -= t.chs2.per;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.garden !== t.chs2.garden) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Gardening:</strong> ');
                t.ch = t.chs.garden;
                t.ch -= t.chs2.garden;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.survival !== t.chs2.survival) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Survival:</strong> ');
                t.ch = t.chs.survival;
                t.ch -= t.chs2.survival;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.pussyxp !== t.chs2.pussyxp) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                el('strong', {}, () => {
                  if (t.chs.sex === 0) {
                    text('Vaginal skill');
                  } else {
                    text('Copulation');
                  }
                  text(':');
                });
                text(' ');
                t.ch = t.chs.pussyxp;
                t.ch -= t.chs2.pussyxp;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.analxp !== t.chs2.analxp) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Anal proficiency:</strong> ');
                t.ch = t.chs.analxp;
                t.ch -= t.chs2.analxp;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.oralxp !== t.chs2.oralxp) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Oral skill:</strong> ');
                t.ch = t.chs.oralxp;
                t.ch -= t.chs2.oralxp;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.kissingxp !== t.chs2.kissingxp) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Kissing skill:</strong> ');
                t.ch = t.chs.kissingxp;
                t.ch -= t.chs2.kissingxp;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.str !== t.chs2.str) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>STRENGTH:</strong> ');
                t.ch = t.chs.str;
                t.ch -= t.chs2.str;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.dex !== t.chs2.dex) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>DEXTERITY:</strong> ');
                t.ch = t.chs.dex;
                t.ch -= t.chs2.dex;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                text('.');
                if (t.ow === t.chs.actnpc) {
                  text(' (over-weight!)');
                }
                html('<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.maxstamina !== t.chs2.maxstamina) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>STAMINA:</strong> ');
                t.ch = t.chs.maxstamina;
                t.ch -= t.chs2.maxstamina;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.int !== t.chs2.int) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>INTELLIGENCE:</strong> ');
                t.ch = t.chs.int;
                t.ch -= t.chs2.int;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.willpower !== t.chs2.willpower) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>WILLPOWER:</strong> ');
                t.ch = t.chs.willpower;
                t.ch -= t.chs2.willpower;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.kind !== t.chs2.kind) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>KINDNESS:</strong> ');
                t.ch = t.chs.kind;
                t.ch -= t.chs2.kind;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.charisma !== t.chs2.charisma) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>CHARISMA:</strong> ');
                t.ch = t.chs.charisma;
                t.ch -= t.chs2.charisma;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html('.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.aw !== t.chs2.aw) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              el('li', {}, () => {
                html('<strong>Weight:</strong> ');
                t.ch = t.chs.aw;
                t.ch -= t.chs2.aw;
                text(' ');
                if (t.ch >= 1) {
                  text('+');
                }
                show(t.ch, '_ch');
                html(' kg.<br>');
                t.aff = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.actnpc === s.bedslave) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              html('<strong>[BED PARTNER]</strong> ');
              if (s.bedslavesex === undefined) {
                show(t.chs.girlname, '_chs.girlname');
                text(' (assigned bed partner) failed to provide you with her services tonight!');
              }
              text(' ');
              if (s.bedslavesex === 1) {
                text('Right before bedtime, ');
                show(t.chs.girlname, '_chs.girlname');
                text(
                  ' provides you with a 20-minute long session of oral sex that ends with you cumming in her mouth. ',
                );
                if (s.bedslavetype >= 1) {
                  text(
                    'The session is pretty rough – you deepthroat the girl on several occasions and make sure she gets to taste your cock in all possible ways.',
                  );
                }
              }
              text(' ');
              if (s.bedslavesex === 2) {
                text('After undressing for the night, you summon ');
                show(t.chs.girlname, '_chs.girlname');
                text(
                  ' to your bedchamber where you fuck her for a good 20 minutes before spraying your load inside her pussy. ',
                );
                if (s.bedslavetype >= 1) {
                  html(
                    'The session is far from <em>vanilla</em>' +
                      ' – you ram the girl really hard and push your manhood deep inside her with each thrust.',
                  );
                }
              }
              text(' ');
              if (s.bedslavesex === 3) {
                text('After undressing yourself and ');
                show(t.chs.girlname, '_chs.girlname');
                text(
                  ', you start giving her ass a good pounding and thrust your cock in and out of her anus for almost 30 minutes before filling her intestines with your cum. ',
                );
                if (s.bedslavetype >= 1) {
                  text('The session is pretty wild - ');
                  show(t.chs.girlname, '_chs.girlname');
                  text(' will definitely feel this fuck tomorrow.');
                }
              }
              t.aff = true;
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1 && s.demandsal === true) {
          text(' ');
          if (t.chs.salarynow < t.chs.salary) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              html('<strong>[SALARY DEMAND]</strong> ');
              show(t.chs.girlname, '_chs.girlname');
              text(' ');
              if (t.chs.actnpc === s.firstwife) {
                text('would like');
              } else {
                text('wants');
              }
              text(' a higher Salary (minimum $');
              show(t.chs.salary, '_chs.salary');
              text(')! ');
              t.aff = true;
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1) {
          text(' ');
          if (t.chs.notpaid >= 1) {
            text(' ');
            if (t.name === t.chs.girlname && t.named !== true) {
              t.named = true;
              el('div', { class: 'uppernocut' }, () => {
                el('strong', {}, () => {
                  show(t.chs.girlname, '_chs.girlname');
                });
              });
              html('<br>');
            }
            el('div', { class: 'padd20left' }, () => {
              html('<strong>[SALARY NOT PAID]</strong> ');
              show(t.chs.girlname, '_chs.girlname');
              text(' is not getting paid due to insufficient funds. ');
              if (t.chs.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              text(' Affection and Anger have been modified! ');
              t.aff = true;
            });
          }
          text(' ');
        }
        text(' ');
        if (t.chs.state >= 1 && t.aff === true) {
          html('<br>');
        }
        text(' ');
      }
      html('<br><center><h3>BIRTHDAYS</h3></center><hr>');
      t.bevents = 0;
      for (t.birthday of values(s.npc)) {
        text(' ');
        if (t.birthday.state >= 1 && t.birthday.revitaluses === undefined) {
          text(' ');
          t.bi = 365;
          t.bi -= t.birthday.agedays;
          text(' ');
          if (t.birthday.agedays >= 360 && t.birthday.agedays <= 364) {
            el('center', {}, () => {
              el('strong', {}, () => {
                show(t.birthday.girlname, '_birthday.girlname');
                text(' (');
                show(t.bi, '_bi');
                text(' day');
                if (t.bi !== 1) {
                  text('s');
                }
                text(' left)!');
              });
              html('<br>');
            });
          }
          text(' ');
          if (t.birthday.agedays === 0) {
            el('center', {}, () => {
              el('strong', {}, () => {
                show(t.birthday.girlname, '_birthday.girlname');
                text(' birthday is today!');
              });
              html('<br>');
            });
          }
          text(' ');
        }
        text(' ');
        if (t.birthday.state >= 1 && t.birthday.revitaluses >= 0) {
          text(' ');
          t.bi = 365;
          t.bi -= t.birthday.realagedays;
          text(' ');
          if (t.birthday.realagedays >= 360 && t.birthday.realagedays <= 364) {
            el('center', {}, () => {
              el('strong', {}, () => {
                show(t.birthday.girlname, '_birthday.girlname');
                text(' (');
                show(t.bi, '_bi');
                text(' day');
                if (t.bi !== 1) {
                  text('s');
                }
                text(' left)!');
              });
              html('<br>');
            });
          }
          text(' ');
          if (t.birthday.realagedays === 0) {
            el('center', {}, () => {
              el('strong', {}, () => {
                show(t.birthday.girlname, '_birthday.girlname');
                text(' birthday is today!');
              });
              html('<br>');
            });
          }
          text(' ');
        }
        text(' ');
      }
      html('<br><center><h3>RELATIONSHIPS</h3></center><hr>');
      if (s.relat1 !== undefined) {
        show(s.relat1, '$relat1');
        html('<br>');
      }
      text(' ');
      if (s.relat2 !== undefined) {
        show(s.relat2, '$relat2');
        html('<br>');
      }
      text(' ');
      if (s.relat3 !== undefined) {
        show(s.relat3, '$relat3');
        html('<br>');
      }
      text(' ');
      if (s.relat4 !== undefined) {
        show(s.relat4, '$relat4');
        html('<br>');
      }
      text(' ');
      if (s.relat5 !== undefined) {
        show(s.relat5, '$relat5');
        html('<br>');
      }
      text(' ');
      if (s.relat6 !== undefined) {
        show(s.relat6, '$relat6');
        html('<br>');
      }
      text(' ');
      if (s.relat7 !== undefined) {
        show(s.relat7, '$relat7');
        html('<br>');
      }
      text(' ');
      if (s.relat8 !== undefined) {
        show(s.relat8, '$relat8');
        html('<br>');
      }
      text(' ');
      if (s.relat9 !== undefined) {
        show(s.relat9, '$relat9');
        html('<br>');
      }
      text(' ');
      if (s.relat10 !== undefined) {
        show(s.relat10, '$relat10');
        html('<br>');
      }
      text(' ');
      if (s.relat11 !== undefined) {
        show(s.relat11, '$relat11');
        html('<br>');
      }
      text(' ');
      if (s.relat12 !== undefined) {
        show(s.relat12, '$relat12');
        html('<br>');
      }
      html('<br>');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 2) {
    text(' ');
    if (s.give === 1) {
      text(' ');
      el('em', {}, () => {
        html('Activate this event ("Visit the market") within the location <b>Redhaven Market</b> to apply ');
        show(s.girlnames, '$girlnames');
        html(' <strong>Happiness</strong> bonus and fulfill her wish.  <br><br>');
        show(s.girlname, '$girlname');
        text(
          ' needs to be set as your primary slave (left slot), not busy with work, conscious and not trapped in bondage before heading out.',
        );
      });
      text(' ');
    }
    text(' ');
    if (s.give === 2) {
      text(' ');
      el('em', {}, () => {
        html(
          'Activate this feature in <strong>Events &amp; Activities</strong> when addressing your slave. <br>' +
            '<br>Going to the theatre will now give an extra bonus since ',
        );
        show(s.girlname, '$girlname');
        text(' has asked you to take her there.');
      });
      text('  ');
    }
    text(' ');
    if (s.give === 3) {
      text(' ');
      el('em', {}, () => {
        html(
          'You must activate this event within the <b>Talk Section</b>' +
            ' to apply the extra Happiness bonus. When activated, ',
        );
        show(s.girlname, '$girlname');
        html(
          ' will be unavailable until you conclude the day (End Day). <br><br>' +
            'You must free her from all current assignments before starting this event.',
        );
      });
      text('  ');
    }
    text(' ');
    if (s.give === 5) {
      text(' ');
      el('em', {}, () => {
        text('Fucking ');
        show(s.girlname, '$girlname');
        html(
          ' viciously will provide her with +1 Happiness each turn. <br><br>' +
            'This bonus applies while engaging in non-Bondage sex and lasts until you conclude the day.',
        );
      });
      text('  ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 4) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>CONTRACT OF SERVITUDE (SL100-A)</h3></center><hr>');
      el('div', { class: 'padd10side written tex16px' }, () => {
        if (t.npc.girlid === 11) {
          text(' I, ');
          show(t.girlname, '_girlname');
          text(' ');
          show(t.last, '_last');
          html(
            ', hereby accept my sentence, proclaimed on March 12, 2488, and resign my status as a free citizen of Ikaanos. I also accept to enter servitude under any <strong>' +
              'bondsmaster</strong> who is in possession of this contract.  ',
          );
        } else if (t.npc.girlid === 10) {
          text(' I, ');
          show(t.girlname, '_girlname');
          text(' ');
          show(t.last, '_last');
          text(
            ', hereby accept my new status as an indentured servant after the transfer from Roxxor Penal Colony. I have resigned any claims to bear the status of a free citizen of Ikaanos and accept that I will enter full servitude under whomever is in possession of this contract. ',
          );
        } else if (t.npc.girlid === 1) {
          text(' I, ');
          show(t.girlname, '_girlname');
          text(' ');
          show(t.last, '_last');
          text(
            ', hereby accept my inherited status as an indentured servant, resigning any claims to free citizenship in the republic of Ikaanos. I am fully at the mercy of House Kymanto or its associates, who may pass this document to any licensed bondsmaster within the Ikaanian Republic. ',
          );
        } else if (t.npc.girlid === 2) {
          text(
            ' I hereby accept my sentence, proclaimed on April 1st, 2489, and resign my status as a free citizen of Ikaanos to the House of Kymanto. I also forfeit all of my rights to any bondsmaster who comes into possession of this document. ',
          );
        } else if (t.npc.girlid === 208) {
          text(' I hereby accept ');
          show(s.pcFirstName, '$pcFirstName');
          text(' ');
          show(s.pcLastName, '$pcLastName');
          text(' as my new bondsmaster and resign all my personal integrity to him.  ');
        } else {
          text(' I, ');
          show(t.girlname, '_girlname');
          text(' ');
          show(t.last, '_last');
          text(', hereby resign my status as a free citizen of Ikaanos and proclaim ');
          show(s.pcFirstName, '$pcFirstName');
          text(' ');
          show(s.pcLastName, '$pcLastName');
          text(' as my bondsmaster, whom I now own full servitude for the duration of this contract. ');
        }
        html('<br><br> I declare myself to be in a sober and unaffected mind while signing this document. ');
        el('ul', {}, () => {
          el('li', {}, () => {
            text('I agree to that Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(' can freely use me for any form of labor that solely benefits his household.');
          });
          if (t.age >= 18 && t.npc.girlid !== 208) {
            el('li', {}, () => {
              text('I fully consent to all forms of sexual activities proposed by Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(', as long as I am not inflicted lethal harm.');
            });
          }
          text(' ');
          if (t.npc.girlid === 208) {
            el('li', {}, () => {
              text('I consent to that my bondsmaster, Mr. ');
              show(s.pcLastName, '$pcLastName');
              html(
                ', holds full control over my body and that he owns the right to use it sexually in <em><strong>' +
                  'any</strong></em> way he wants.',
              );
            });
          }
          el('li', {}, () => {
            text('I agree to that all of my social rights and material possessions befall the household of Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('.');
          });
          if (t.status <= 1) {
            el('li', {}, () => {
              text('I understand that ');
              show(s.pcLastName, '$pcLastName');
              text(
                ' has the right to end my life should I inflict him or his household any serious and intended harm.',
              );
            });
          }
        });
        text(
          ' The action of resigning citizenship and enter full servitude is done by my own free will and I fully accept the terms stated in this document. As part of this agreement, Mr. ',
        );
        show(s.pcLastName, '$pcLastName');
        html(' has agreed to provide me with food and shelter for as long as I remain in his household. <br><br>');
        if (s.girlid === 2) {
          html(' <strong>Daisy Duck</strong> ');
        } else {
          text(' ');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(' ');
            show(t.last, '_last');
          });
          text('  ');
        }
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 5) {
    html(
      '<div id="wrapper2"> <center><h1>COMBAT SYSTEM</h1></center> <hr> <div class="padd10side">' +
        ' Masters of Raana features an advanced combat system where you’re able to use many different strategies to overcome your enemies. <br>' +
        '<br> <br> <center><h3>MOVEMENT AND DISTANCE</h3></center> <hr>' +
        ' Each participant can place themselves in either <em>distant combat</em> or <em>close combat</em>' +
        ". Distant combat is better for certain weapons, like rifles, while a shotgun and a handgun are more efficient in close combat. Melee weapons require the wielder to enter close combat before he's able to use them.  <br>" +
        '<br>' +
        ' Moving between close combat and distant combat takes up one action. Charging or withdrawing makes you unable to fire or attack during the same round you’ve moved.<br>' +
        '<br> <center><h3>ENGAGING IN COMBAT</h3></center> <hr>' +
        " You can attack your enemy using either ranged weapons or melee weapons. It's possible to fire ranged weapons from both distant and close combat, while melee weapons are only usable in close combat. <br>" +
        '<br>' +
        " Your Ranged weapon-skill determines the chance of success when firing a weapon. Certain situations can either improve or lower this value, like distance to the enemy, type of weapon, if you're mortally wounded and so forth.<br>" +
        '<br>' +
        " Your Melee weapon-skill partly determines the chance of success when using close combat weapons like a sword or a sledgehammer. The target’s DEXTERITY attribute (i.e., ability to dodge) and his armor's weight are also two factors that affect if you're able to hit him or not. <br>" +
        '<br> There’s always a 5% chance to score a <em>Critical hit</em>' +
        '. A critical hit seldom fails to hit its target, even if it’s an untrained girl’s fist aiming for a melee master’s face. The critical hit will cause an additional 15 pts. of damage on its target and <strong>' +
        'raise the skill</strong> of whoever executed the attack by one point.<br><br>' +
        ' The type of weapon determines how much damage the enemy receives. Every weapon has a unique <em>' +
        'damage value</em>' +
        " that adds itself to a random dice roll (1-20). The attacker’s STRENGTH will also modify damage if he's using a melee weapon, meaning a weak girl will cause less injury than a normal man, and a strong warrior will, in many cases, deliver an even harder blow to his opponent. This is <strong>" +
        'Damage Bonus</strong>' +
        ', and a character will start receiving this bonus when his STRENGTH reaches 50. <br><br> <br>' +
        ' <center><h3>FOLLOWERS</h3></center> <hr>' +
        ' Fighting alone can be tough, especially if several enemies attack you at once. In <em>' +
        'Masters of Raana</em>' +
        ', you can build a troop consisting of a maximum of five combatants, including yourself. If you own two slaves, you can arm both with whatever combat style you’ve decided to train them in. If this isn’t enough, or if you just want to keep your slaves safe at home, you’re also able to hire two mercenaries and add them to your force. Mercenaries are hired with a one-time contract fee, and a daily upkeep wage. These amounts will vary greatly depending on equipment and skill – from poorly equipped ruffians to near-invincible senior space marines.<br>' +
        '<br>  <br> <center><h3>ARMOR</h3></center> <hr>' +
        ' Armor is a great lifesaver. Almost every soldier and adventurer use it – if they can afford to dress themselves in protective gear. <em>' +
        'Masters of Raana</em>' +
        ' features several different armors, from the extra-light padded armor to the expensive combat armor. <br>' +
        '<br> Armors have a unique value called <em>Soak</em>' +
        '. The Soak value automatically absorbs damage that you receive from an opponent. The subtraction is easy - a Heavy Leather Armor with Soak Value 14 will decrease every incoming hit by 14 points.<br>' +
        '<br> Armors also have a <em>Condition</em>' +
        ' value. If you receive damage that penetrates your armor, the armor has a 20% risk of getting its <em>' +
        'Soak</em>' +
        ' value decreased by a small amount. Make sure you repair your armor at an Armor store before heading out on adventures! A broken armor (Soak reaches 0) will be permanently removed from your inventory.<br>' +
        '<br>' +
        " Armor is great – but a heavy armor will make you an easier target when someone attacks you with a melee weapon. An armor decreases the wearer's DEXTERITY and his ability to dodge incoming attacks.<br>" +
        '<br> <br> <center><h3>AMMUNITION AND CONDITION</h3></center> <hr> Ammunition is expensive in <em>' +
        'Masters of Raana</em>' +
        ', making the use of melee weapons a good alternative if you face weaker opponents.<br><br>' +
        ' Every weapon has a special type of ammunition that you can buy in most gun shops throughout Ikaanos. The Remington rifle uses .30-06 bullets, the shotgun 12-gauge shells, and the crossbow demand a supply of bolts. You spend ammunition every time you attack an opponent with a ranged weapon, and if you deplete your ammunition, the associated firearm becomes useless. Always make sure that you’re carrying at least a reliable combat knife as a backup!<br>' +
        '<br>' +
        " Advanced ammo count applies to the player only and not to his slaves or mercenaries. Slaves have ammo packs, which you need to refill after a certain number of fought battles. Mercenaries always stock themselves with enough ammo if they use ranged weapons, so that's nothing the player needs to worry about. <br>" +
        '<br>' +
        ' Just as armor, all weapons have a Condition value. When fired (ranged) or swinged (melee), the weapon has a small chance of having its condition lowered. If the condition value passes below 50%, the weapon’s worn state affects the damage output. <b>' +
        'Weapon condition is still WIP and not yet implemented!</b> <br><br> <br> <center><h3>EXPERIENCE</h3>' +
        '</center> <hr>' +
        " When you or your slaves score a Critical hit, the weapon's related combat skill will immediately increase by 1. Another way to raise your ranged and melee skills is through training outside of actual combat. While at your house, check out the section <strong>" +
        'Improve skills</strong> to learn more.<br><br> <br> <center><h3>DEATH</h3></center> <hr>' +
        ' Mercenaries immediately disappear from your troop when their HEALTH reaches zero. <br><br>' +
        ' Your slaves never suffer permanent death in combat; when their health reaches zero, the unfortunate servant becomes incapacitated. An incapacitated slave will suffer severe permanent losses to several attributes after they’ve regained consciousness.<br>' +
        '<br> The same applies to the player. An enemy cannot permanently kill you.<br><br>' +
        ' However, the damage to your physical attributes will take several weeks to recover from, and there’s also a high risk that the victors will plunder your body from valuable possessions. This makes combat dangerous while also removing immersion-breaking forced restarts from an earlier save if you lose a battle.  </div>' +
        ' </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 6) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h1>GAME SYSTEM</h1></center><hr>');
      el('div', { class: 'padd10side' }, () => {
        html(
          ' In <em>Masters of Raana</em>' +
            ", an invisible dice-roll determines every important action's outcome by checking the appropriate ATTRIBUTE or Skill. To count as a success, the roll (1-100) needs to be <em>" +
            'lower</em> than the attribute or skill involved. <br><br>' +
            " A wide range of other factors further modifies the check, like the target's affection for you if you're attempting to persuade someone or an enemy's DEXTERITY if he tries to avoid a melee attack. Things like weather, your hygiene, age, or if you're tired or feeling fresh might also add/subtract to the chance of success, depending on what type of action you're performing.  <br>" +
            '<br><center><h3>ATTRIBUTES</h3></center><hr>' +
            ' ATTRIBUTES are five defining statistics that represent the core of a character, and they have a significant impact on many of the things you undertake in Masters of Raana. Each Skill is dependent on an attribute, and in some cases, attributes give a small boost to every skill check you undertake during gameplay. Basic actions – like breaking down a door (Strength), jumping/climbing (Dexterity), or enduring a sexual orgy (Stamina) are solely determined by an attribute check, wherein more advanced actions like gambling, hacking computers, or firing a weapon, are dependent on a skill check.<br>' +
            '<br><br><hr><center><b>- STRENGTH -</b></center><div class="tex10px"><br></div>',
        );
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              " STRENGTH is a measurement of your physical power and muscular build. The ATTRIBUTE'S main use is as a modifier to the damage done in melee combat. You also use STRENGTH to smash through obstacles and refine the efficiency with heavier weapons. <br>" +
              '<br>' +
              'Keeping your body trimmed is important if you want to get laid. A high value in STRENGTH will give you a small bonus when seducing the opposite sex. </div>',
          );
          el('div', { class: 'questleft' }, () => {
            html('<br>');
            if (s.state === 0) {
              html(' <img src="Pics/Player/str.png"> ');
            } else {
              html(' <img src="Pics/Player/str.png">');
            }
          });
        });
        html('<br><hr><center><b>- STAMINA -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' STAMINA affects the amount of damage you receive in combat. It also determines how fast you heal injuries, how quickly you regain your Stamina Points, and how resilient you are when it comes to enduring long sessions of sexual activities.<br>' +
              '<br> This ATTRIBUTE also modifies the outcome of physical training sessions.  </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/Player/stam.png"> ');
            } else {
              html(' <img src="Pics/Player/stam.png">');
            }
          });
        });
        html('<br><hr><center><b>- DEXTERITY -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' DEXTERITY determines your general acrobatic skills - like climbing walls, running through a minefield, or fleeing from an enemy. <br>' +
              '<br>' +
              "The attribute's main use is during combat, where a Dodge roll checks your DEXTERITY when someone tries to hit you with a melee weapon.  </div>",
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/ Player/dex.png"> ');
            } else {
              html(' <img src="Pics/Player/dex.png">');
            }
          });
        });
        html('<br><hr><center><b>- WILLPOWER -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              " WILLPOWER is a measurement of a character's self-esteem, honor, and mental health. It boosts all your manipulation, seduction, and persuasion attempts when interacting with other characters. <br>" +
              "<br> It's also a useful ATTRIBUTE when gambling or carousing at the tavern. </div>",
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/Player/will.png"> ');
            } else {
              html(' <img src="Pics/Player/will.png">');
            }
          });
        });
        html('<br><hr><center><b>- INTELLIGENCE -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              " INTELLIGENCE determines a character's focus, wits, and sharp-mindedness. This ATTRIBUTE adds a sizeable bonus if you're trying to educate one of your slaves or attempting to pull skill points from a book. <br>" +
              '<br>' +
              'A high value in INTELLIGENCE will also boost your manipulation attempts when interacting with other characters. </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/Player/int.png"> ');
            } else {
              html(' <img src="Pics/Player/int.png">');
            }
          });
        });
        html(
          '<br><br><center><h3>SKILLS</h3></center><hr>' +
            ' A skill check executes immediately when you perform an advanced action like crafting a tendstim, reading a book, or firing a 9mm pistol. Some skills also add a passive, permanent effect on certain factors in Masters of Raana. <br>' +
            '<br><hr><center><b>- Academics -</b></center><div class="tex10px"><br></div>',
        );
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              " Academics is a measurement of a char- acter's general knowledge. An Academic check executes when you attempt a <strong>" +
              "library search</strong> at <em>The Historical Society</em> or <em>The Explorer's Guild</em>" +
              '. A high value in Academics will eventually grant you the rank of professor at Whitehaven Academy, if you decide to enlist as a teacher there.<br>' +
              '<br>' +
              ' If the value in Academics goes above 74, your supreme knowledge also supplies you with a small amount of <strong>' +
              'Influence</strong> each day.  </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/Player/aca.png"> ');
            } else {
              html(' <img src="Pics/Player/aca.png">');
            }
          });
        });
        html('<br><hr><center><b>- Chemistry -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' Chemistry is an essential skill if you want to create bombs, TendStim healing kits, drugs, and other chemical or alchemical mixtures. <br>' +
              '<br>' +
              ' Teaching chemistry at the Academy is a sought-after assignment that can generate substantial wealth to your household. </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/Player/chem.png"> ');
            } else {
              html(' <img src="Pics/Player/chem.png">');
            }
          });
        });
        html('<br><hr><center><b>- Science -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' Science determines your scientific know-how and skill in handling computers, hacking terminals, or bypassing security grids. A high value in Science will also grant you a nice bonus when gambling at the tavern. <br>' +
              '<br>' +
              ' As with Medicine, Science is also a highly respected skill among the upper classes of Ikaanos, and a skilled teacher can gather a lot of Influence and wealth from teaching this to younger students at the Academy. </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/Player/tech.png"> ');
            } else {
              html(' <img src="Pics/Player/tech.png">');
            }
          });
        });
        html('<br><hr><center><b>- Melee combat -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' Melee combat determines your aptitude when attacking an enemy with close-combat weapons like daggers, swords, sledgehammers, or quarterstaffs. <br>' +
              '<br>It also governs your unarmed proficiency (fists and kicks). </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/Player/melee.png"> ');
            } else {
              html(' <img src="Pics/Player/melee.png">');
            }
          });
        });
        html('<br><hr><center><b>- Ranged combat -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' Ranged combat involves the handling of every ranged weapon in Masters of Raana - crossbows, rifles, shotguns, and pistols.<br>' +
              '<br> This skill also governs weapon repair, weapon upgrades, and similar actions. </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/Player/ranged.png"> ');
            } else {
              html(' <img src="Pics/Player/ranged.png">');
            }
          });
        });
        html('<br><hr><center><b>- Gambling -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' The gambling skill shows your proficiency in playing cards and various boardgames. <br><br>' +
              "It's mostly used in taverns to acquire cash, and that is also the best way to improve its value – even if an impressive Science skill will grant you a small bonus to every Gambling check.  </div>",
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/Player/gambling.png"> ');
            } else {
              html(' <img src="Pics/Player/gambling.png">');
            }
          });
        });
        html('<br><hr><center><b>- Stealth -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' Stealth determines your success when sneaking or hiding from enemies. A proficient value will also grant you access to surprise attacks in some circumstances. <br>' +
              '<br>' +
              " It's also an essential skill when performing theft attempts and when you're outside the city hunting for game - in combination with the <strong>" +
              'Survival skill</strong>. </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/Player/stealth.png"> ');
            } else {
              html(' <img src="Pics/Player/stealth.png">');
            }
          });
        });
        html('<br><hr><center><b>- Survival -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' Survival executes when performing outdoor activities, such as hunting, fishing, or setting up camp. A camp is essential if you or your followers need to restore Stamina Points, heal injuries, or prepare food while out on expeditions. </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/player/survival.png"> ');
            } else {
              html(' <img src="Pics/Player/survival.png">');
            }
          });
        });
        html('<br><hr><center><b>- Manipulate -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' A slavemaster, negotiator, or merchant uses his Manipulate skill to get people to do his will – either by persuasion or threats. <br>' +
              "<br>It's an essential skill if your goal is to keep a household stocked with obedient slaves.  <br>" +
              '<br>' +
              " A value above 74 means you've begun to master the art of ruler techniques, giving you a small bonus in every social skill check, regardless of your approach. </div>",
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/player/mani.png"> ');
            } else {
              html(' <img src="Pics/Player/mani.png">');
            }
          });
        });
        html('<br><hr><center><b>- Charm -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              " Charm is a measurement of your looks and charisma, and how other people perceive you. It's also a less invasive form of persuasion – a Charm roll executes every time you choose a passionate or kind approach while seducing a partner or slave. <br>" +
              '<br>' +
              " A value above 74 means you're a very likable guy, giving you a small bonus in every social skill check, regardless of your approach. </div>",
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/player/charm.png"> ');
            } else {
              html(' <img src="Pics/Player/charm.png">');
            }
          });
        });
        html('<br><hr><center><b>- Copulation -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' The Copulation skill measures a male’s experience and technique regarding intercourse with a female partner. A high value is less likely to cause unpleasantness and will bring her to orgasm faster. </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/player/fuck.png"> ');
            } else {
              html(' <img src="Pics/Player/fuck.png">');
            }
          });
        });
        html('<br><hr><center><b>- Bondage -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' The Bondage skill tells how far you’ve gone into the dark world of kinky sex – and your knowledge about the steps to make your submissive partner aroused by nipple clamps, gags, blindfolds, anal hooks, and similar devices.    </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/player/bond.png"> ');
            } else {
              html(' <img src="Pics/Player/bond.png">');
            }
          });
        });
        html('<br><hr><center><b>- Flagellation -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              ' Every master or mistress can wield a cane, but the true art of flagellation aims at summoning submissive arousal from your victim. It builds sexual ecstasy with every lash by combining emotions of pain, exposure, and defeat. </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/player/whip.png"> ');
            } else {
              html(' <img src="Pics/Player/whip.png">');
            }
          });
        });
        html('<br><hr><center><b>- Cunnilingus -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              " The Cunnilingus skill determines your knowledge about the female sexual organ and how to pleasure a woman with your non-phallos extremities (tongue and fingers). A value above 74 will however add a small bonus whenever you're involved in vaginal intercourse. <br>" +
              '<br>' +
              ' A well-performed cunnilingus is a good way to get a girl aroused and may catapult a seduction attempt into sexual intercourse right away. </div>',
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/player/lick.png"> ');
            } else {
              html(' <img src="Pics/Player/lick.png">');
            }
          });
        });
        html('<br><hr><center><b>- Kissing -</b></center><div class="tex10px"><br></div>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright">' +
              " Besides knowing your way inside a girl's mouth, this skill also executes when cuddling or comforting her.  <br>" +
              '<br>' +
              " A devout master uses his Kissing skill to bring pleasure and arousal to his partner before and during sexual intercourse. It's a good and safe way to show your appreciation without being too invasive. </div>",
          );
          el('div', { class: 'questleft' }, () => {
            if (s.state === 0) {
              html(' <img src="Pics/player/kiss.png"> ');
            } else {
              html(' <img src="Pics/Player/kiss.png">');
            }
          });
        });
        html(
          '<br><br><br><center><h3> HEALTH</h3></center><hr>' +
            " HEALTH is life. You're immediately incapacitated if this value reaches zero or below. The same goes for your slaves and companions. <br>" +
            '<br>' +
            " Your STAMINA attribute governs the regeneration of HEALTH, which can take up to several weeks if you were badly wounded in a battle or while doing something hazardous. TendStim units can decrease the time it takes to heal your HEALTH, but they're both scarce and expensive.     <br>" +
            '<br><center><h3> STAMINA POINTS</h3></center><hr>' +
            " Stamina points is not an ATTRIBUTE or Skill in the technical sense, but still an important number to keep your eyes on. Each complicated action, like walking through a storm, hunting in the woods, involving yourself in sexual activities, or working at the chemical processing plant, will drain your Stamina Point pool. When you've used all your Stamina Points, you're exhausted and need to rest immediately. A good night's sleep will automatically restore most of your Stamina Points and prepare you for another day of activities. <center>" +
            '<h3> INFLUENCE</h3></center><hr>' +
            " You gather Influence from throwing parties, spending money, upgrading your home, finishing quests, and succeeding in social situations. Your Influence determines whether you're a low-life punk or a guy who deserves respect.  <br>" +
            '<br>' +
            ' You need to reach a certain amount of Influence to access Ikaanos finer districts or if you want to visit the Mastersphere. If high enough, Influence will also add a small bonus to any persuasion attempts you undertake. ',
        );
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 7) {
    html(
      '<div id="wrapper2"> <center><h3>BODY TYPE</h3></center> <hr>' +
        " Your character's body type will primarily modify STRENGTH and DEXTERITY, boosting a specific combat style if you want to narrow yourself to either melee or ranged weapons.<br>" +
        '<br>' +
        ' Body type also causes some lesser modifications when it comes to persuasion; certain slaves are more affectionate to specific body types, and a "Stocky build" will give you a tiny bonus to intimidation and domination attempts. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 8) {
    html(
      '<div id="wrapper2"> <center><h3>PENIS SIZE</h3></center> <hr>' +
        " The size of your male character's member is more important than you might think. Having a larger penis will cause unpleasantness for virgin or petite partners, but its massiveness will also drain a slave's WILLPOWER and make her obedient faster. <br>" +
        '<br>' +
        'Your choice will also add another flavor to many sexually-oriented texts while playing the game. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 9) {
    html(
      '<div id="wrapper2"> <center><h3>CUM LOAD</h3></center> <hr>' +
        " A select few males on Raana have developed an abnormal amount of semen. Ikaanos' dwindling medical profession points to passive radiation from the planet's core as a possible explanation to why this has occurred. But despite an enlarged prostate, they've discovered no signs of malignancy other than the unpleasantness it might cause the male's sexual partner. <br>" +
        '<br>' +
        ' Choosing anything above "Normal" will affect all forms of oral interactions negatively, especially the ejaculation part. But if your partner or slave loves oral sex, a massive ejaculation might make the girl happier and more submissive. It will also decrease her hunger by a small amount if she swallows your load. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 10) {
    text(' ');
    if (s.disp_kym === 1) {
      html(
        " Maybe I should visit Kymanto Hall in Hamilton Square to join the ranks of my brother's old associates?<br>" +
          '<br>',
      );
      if (s.cash <= 5000 && s.credit <= 399) {
        html("This might be the invitation I've waited for? I'm really in need of some well-paid work. <br><br>");
      }
      text(" I could check that place out once I've gotten my bearings around here and settled into my new house. ");
    }
    text(' ');
    if (s.disp_kym === 2) {
      text(
        ' I need to pick up a satchel of stem grains from Mr. Derwin of Kymanto Hall. He tasked me with delivering it to Grandwell House in Whitehaven. ',
      );
    }
    text(' ');
    if (s.disp_kym === 3) {
      text(
        ' I have received a satchel of stem grains from Mr. Derwin of Kymanto Hall. He tasked me with delivering it to Grandwell House in Whitehaven. ',
      );
    }
    text(' ');
    if (s.disp_kym === 4) {
      text(' I should check this spooky place out completely. Where the fuck is everybody? ');
    }
    text(' ');
    if (s.disp_kym === 5 || s.disp_kym === 6) {
      text(' I need to get out of this fucking mess! ');
    }
    text(' ');
    if (s.disp_kym === 7) {
      text(' I should report back to Mr. Derwin in Kymanto Hall. ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 11) {
    html(
      '<div id="wrapper2"> <center><h3>TOTALUBE</h3></center> <hr>' +
        ' Launched in 2099 after a questionable trial, TotaLube, dubbed "The sex facilitator", offers birth control, complete elimination of menstruation, and an odorless and lubricated anus in one pill that’s taken just twice a week.  </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 12) {
    text(' ');
    if (s.disp_walton === 26) {
      html(
        ' Mr. Walton wants me to head over to Amber Mall in Hamilton SQ and speak to Jack "the half-wit", who used to work at Walton\'s Smithery before the burglary.<br>' +
          '<br>' +
          " He's only available between 8pm and 10pm, doing some last-minute chores behind the big mall building. ",
      );
    }
    text(' ');
    if (s.disp_walton >= 29 && s.disp_walton <= 34 && t.tempjournal !== true) {
      text(
        ' Jack mentioned that "Old Cooney" in Westside probably knows about the gunstocks. I should head over to his house and investigate further. ',
      );
    }
    text(' ');
    if (s.combat !== 56) {
      text(' ');
      if (s.disp_walton === 36 || s.disp_walton === 35) {
        html(
          ' The Pantoon Laundry in Whitehaven acts as a front to a small fencing organization, according to Philip Cooney. I should investigate the house he mentioned. <br>' +
            '<br> He also told me that the Pantoons stole one of his slaves just a few days ago. ',
        );
        if (s.michelle_coon !== true) {
          text('Finders Keepers!');
        } else {
          text("Cooney asked me to bring her back to him, and he's willing to pay 8,000 dollars for the delivery.");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.disp_walton === 37 && s.combat === 56) {
      text(' I must fight myself out from this fucking mess! ');
    }
    text(' ');
    if (s.disp_walton >= 37 && s.disp_walton <= 40 && s.combat !== 56) {
      text(
        " I've retrieved the gunstocks from Pantoon Laundry and should head back to Walton's Weaponstore in Redhaven.  ",
      );
    }
    text(' ');
    if (s.disp_walton === 101) {
      text(" I'll have to launch another attack at the laundry if I want to get hold of those gunstocks. ");
    }
    text(' ');
    s.tutorial = 0;
    text(' ');
  }
  text(' ');
  if (s.tutorial === 13) {
    text(' ');
    if (s.quest1 === 3) {
      html(
        " I should head over to Westside District and see what I can do about those Freebooters who've been disturbing Abbot Roo, a store owner in Redhaven. <br>" +
          "<br>They're holding out in an old warehouse that's marked on my map. ",
      );
    }
    text(' ');
    if (s.quest1 === 8) {
      text(' Those fucking freebooters have defeated me. I should return with better arms and crew! ');
    }
    text(' ');
    if (s.quest1 === 9) {
      text(" I've defeated the Westside freebooters. I should bring back the good news to Abbot Roo in Redhaven! ");
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 14) {
    text(' ');
    if (s.quest_ms === 1) {
      text(
        " Eliana found something while serving that Spheremaster. She's too stressed right now to discuss it detail. I'll have to fuck her again and ask more about it then. ",
      );
    }
    text(' ');
    if (s.quest_ms === 2) {
      text("That case sounds really interesting! She might let me see it next time I'm doing her.  ");
    }
    text(' ');
    if (s.quest_ms === 3) {
      html(
        "Eliana agreed to let me have the case, with the key, if I help her escape from Furry's Tavern. She gave me the date when Furry ships her off to a mansion outside the city. I should find a good spot in the woods and ambush that caravan. <br>" +
          '<br>' +
          " Gear up, hire some mercenaries and travel to Darkmere when you're ready. Missing this opportunity will cancel Eliana's quest!  ",
      );
    }
    text(' ');
    if (s.quest_ms === 5) {
      text(
        " Eliana is waiting for me at a small cottage in Preacher's Pond. I can go there and add her to my household when I'm ready to take her in. ",
      );
    }
    text(' ');
    if (s.quest_ms === 6) {
      text(
        " I've added Eliana to my household. However, I need to clear things with Furry before his goons notice that their Master's old fuck-toy is back in town. ",
      );
    }
    text(' ');
    s.tutorial = 0;
    text(' ');
  }
  text(' ');
  if (s.tutorial === 15) {
    text('  ');
    if (s.quest_book === 1) {
      text(' ');
      if (s.workbook === 1) {
        text(' ');
        if (s.bookinvest >= 100) {
          html(
            " I've collected enough clues to get a better look at what's going on at The Secret Garden Bookstore. <br>" +
              '<br> I can review these clues in my Library.  ',
          );
        } else {
          html(
            ' One of my girls is currently collecting clues over at The Secret Garden Bookstore.  <br><br>' +
              " I won't see any progress unless the girl is either Juno Rowena or if her INTELLIGENCE is 50+ <strong>" +
              'and</strong> her Affection is Amiable+. <br><br><br><br>',
          );
          el('center', {}, () => {
            el('div', { class: 'padd20right' }, () => {
              html('<strong>PROGRESS</strong><br>');
              el('progress', { value: String(s.bookinvest), max: '100' });
            });
          });
        }
        text(' ');
      } else {
        text(
          " I have a feeling that things are not what they seem over at The Secret Garden Bookstore. I should apply a trustworthy girl and let her investigate what's going on. ",
        );
        if (s.workbook === undefined) {
          text('I have to ask Mrs. Bouchard about the assignment ("Need slaves?") before it becomes available.');
        }
        html(
          '<br><br> Note! The assigned NPC needs to be either Juno Rowena <em>or</em> have Affection <strong>' +
            "Amiable+</strong> and an <strong>INTELLIGENCE that's 50+</strong>! ",
        );
      }
      text(' ');
    }
    text('  ');
    if (s.quest_book === 2) {
      el('div', { class: 'tex13px' }, () => {
        html(" I've had my girls gather some clues over at The Secret Garden Bookstore. <br><br>");
        if (s.quest_book2 === 1) {
          html(
            '<strong>The Lesano dance?</strong>' +
              " Maybe I can find something in the Town Hall's archives about that phenomenon.",
          );
        } else {
          html(
            '<div class="green">The Lesano Dance.</div>' +
              ' Obviously a strong connection to the cult of The Yellow Queen.',
          );
        }
        html('<br><div class="tex6px"><br></div>');
        if (s.quest_book3 === 1) {
          html(
            '<strong>The mysterious visitor.</strong>' +
              " I could intercept the strangely-dressed woman when she's leaving The Secret Garden. I have her signalment. Usually leaves the bookstore around 5pm. ",
          );
        } else {
          html('<div class="green">The mysterious visitor.</div> Evidence letter and elixir collected. ');
          if (s.quest_book3 <= 3) {
            text('I can review the letter in my library.');
          } else {
            text('STRONG evidence suggesting that Mrs. Bouchard is planning something.');
          }
        }
        html('<br><div class="tex6px"><br></div>');
        if (s.quest_book4 === 1) {
          html('<strong>Elsa Wender.</strong> According to ');
          show(s.bookclue3.girlname, '$bookclue3.girlname');
          text(', Elsa lives in one of the houses close to Westside Cathedral (after 5 pm).');
        } else {
          html(
            '<div class="green">Elsa Wender.</div>' +
              ' Making corruption potions for Mrs. Bouchard (?). Evidence collected.',
          );
        }
      });
    }
    text(' ');
    if (s.quest_book === 3) {
      html(
        " I've gathered enough evidence to have a strong case against Mrs. Bouchard.  <br><br>" +
          " I should probably confront her first before turning over what I've found to the republic authorities. Maybe she'll add the last nail to her own coffin. ",
      );
    }
    text(' ');
    if (s.quest_book >= 4 && s.quest_book !== 99) {
      html(
        '<div class="tex13px"> I\'ve spoken to Mrs. Bouchard and I know what she\'s up to. <br><br>' +
          ' I can either choose to stay silent and receive a regular delivery of Lesano elixirs or drop the evidence over to the authorities at the Town Hall in Hamilton Square. If I turn in the evidence, The Secret Garden and all assignments will no longer be accessible.   <br>' +
          '<br> <strong>Note!</strong>' +
          ' Keeping The Secret Garden active might produce political events that affect City Corruption and Control. </div>',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 16) {
    html(
      " It's been almost six months, but I should check back with The Explorer's Guild in North Whitehaven and see if I can get that reimbursement they promised me. My leg is still acting up. <br>" +
        '<br><strong>THIS QUEST IS WIP!</strong> ',
    );
    s.tutorial = 0;
    text(' ');
  }
  text(' ');
  if (s.tutorial === 17) {
    text(' ');
    if (s.quest_aria === 1) {
      html(
        ' Buying, training, and subjugating Aria Bianchi would make me an important and respected man in Ikaanos.  <br>' +
          '<br>',
      );
      if (s.ariadays >= 1) {
        text("I'll be able to purchase her in ");
        el('strong', {}, () => {
          show(s.ariadays, '$ariadays');
          text(' days');
        });
        text(' from');
      } else {
        text("She's currently for sale at");
      }
      html(
        ' the Slave Market in Crystal Heights. I need be ready with at least 35,000 dollars according to Mr. Derwin. <br>' +
          '<br>' +
          " As she's exclusive to Kymanto and licensed slavers, I can pick her up when I feel I'm ready to start with the girl's training. ",
      );
    }
    text(' ');
    if (s.quest_aria === 2) {
      html(
        " I've just bought Aria Bianchi from the Slave Market in Crystal Heights. <br><br>" +
          'I should talk to her and see if she has any vital information that could be of use to me.<br><br>' +
          "I could also just start with Mr. Derwin's mission - breaking her down and turning her into an obedient fuck-toy. ",
      );
    }
    text(' ');
    if (s.quest_aria === 3) {
      html(
        " I've spoken to Aria Bianchi. She's a tough bitch, but she'll agree to be more lenient if I help her rescuing a group of rebels from a prison camp in the Corazon Jungles. I can reach Corazon from the Ferry Point at Darkmere. I should bring a good crew. Aria <strong>" +
          'must</strong> be one of my Followers! <br><br>' +
          ' (This is an optional quest. Go to Kymanto Hall, with Aria as a Follower, and choose "Review Aria" if you want to continue being loyal to Mr. Derwin).   ',
      );
    }
    text(' ');
    if (s.quest_aria === 4) {
      html(
        " I've arrived at Corazon Gorge. There's no other option than to attack the prison camp if I want to help Aria free her friends. <br>" +
          "<br> Doing some exploration in Corazon while we're here would probably not hurt, however. ",
      );
    }
    text(' ');
    if (s.quest_aria === 7 || s.quest_aria === 8) {
      html(
        ' I believe Miss Bianchi has plans to continue her fight against The Chancellor. I could either help her, and take advantage of the situation, or train her into an obedient slave. <br>' +
          '<br>' +
          ' If you want to stay true to The Kymanto Syndicate, you can review her current status at Kymanto Hall.  <br>' +
          '<br> If you want to help Aria\'s rebellion, reach Affection Amiable+ and click "Talk &gt; Ask". ',
      );
    }
    text(' ');
    if (s.quest_aria === 9) {
      html(
        " I've decided to help Aria's rebellion. We've discussed the status of the rebel forces, which are in dire need of military supplies and financial help. I need to build up their power by donating weapons and money. <br>" +
          '<br>' +
          " You're able to reach a rebel contact at Rambler's Cliff in Sewo's Bend (Darkmere &gt; Kahill outpost). Unlocking this location requires Aria as a Follower.  ",
      );
    }
    text(' ');
    if (s.quest_aria === 10) {
      html(
        " I'm helping Aria to rebuild the rebel forces. I can do that through monetary donations, donating captured slaves (from Sewo's Bend's map pane) or by dismissing Aria from my household. Certain random Political events might also increase the rebels' power over time. <br>" +
          '<br><strong>Power value:</strong> ',
      );
      if (s.faction.rebel.power <= 2499) {
        text(' ');
        print(setup.formatNumber(s.faction.rebel.power));
        text(' (need 2,500+)');
      } else {
        el('div', { class: 'green' }, () => {
          print(setup.formatNumber(s.faction.rebel.power));
          text('/2,500');
        });
      }
      html('.<br><strong>Fighters:</strong> ');
      if (s.faction.rebel.men <= 1799) {
        text(' ');
        print(setup.formatNumber(s.faction.rebel.men));
        text(' (need 1,800+)');
      } else {
        el('div', { class: 'green' }, () => {
          print(setup.formatNumber(s.faction.rebel.men));
          text('/1,800');
        });
      }
      html('.<br><strong>Cash:</strong> ');
      if (s.faction.rebel.money <= 499999) {
        el('div', { class: 'red' }, () => {
          hovertip('Need $300,000+ to execute master events!', () => {
            text('$');
            print(setup.formatNumber(s.faction.rebel.money));
            text(' ');
          });
        });
      } else {
        el('div', { class: 'green' }, () => {
          text('$');
          print(setup.formatNumber(s.faction.rebel.money));
        });
      }
      text(' ');
    }
    text(' ');
    if (s.quest_aria === 11 && s.quest_aria2 === undefined) {
      text(
        ' The Rebel forces are strong enough to enter phase two. I should talk to Aria and see what she has to say about our next step. ',
      );
    }
    text(' ');
    if (s.quest_aria === 11 && s.quest_aria2 >= 0) {
      html(
        ' Aria needs help with three tasks that I can perform in any order: <br><br><strong>' +
          'Secure launch codes for ICS Zephyr</strong> ',
      );
      if (s.quest_aria2 >= 2) {
        html('<div class="green">(Task completed!)</div>');
      } else {
        text('(Republic Palace > Closed gardens).');
      }
      html('<br><br><strong>Recruit and befriend Lt. Milou Skye</strong> ');
      if (s.quest_aria3 >= 2) {
        html('<div class="green">(Task completed!)</div>');
      } else {
        text('(Shuttle station> Amiable+ > Talk).');
      }
      html('<br><br><strong>Hack the HC at USS Seneca</strong><br>');
      if (s.quest_aria4 >= 2) {
        html('<div class="green">(Task completed!)</div>');
      } else {
        text(' (Shuttle station > Deck II > Section III).');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_aria === 12) {
      html(
        " I've completed all the tasks Aria asked me to do. <br><br>" + 'I should go talk to her as soon as possible. ',
      );
    }
    text(' ');
    if (s.quest_aria === 13) {
      html(
        " I should gather a VERY POWERFUL crew, with Aria included; load up on stims, combat stims, doctor's kits and ammo and head over to Crystal Heights to start the assault. <br>" +
          '<br>' +
          " Once we've positioned ourselves, Aria will signal the rebel army outside Ikaanos. Their attack should be enough distraction to more or less empty The Palace of crawlers and space marines. ",
      );
    }
    text(' ');
    if (s.quest_aria === 17) {
      html(
        ' I should get some rest and restock my supplies for the final assault against USS Seneca. <br><br>' +
          ' Spend at least <strong>one</strong>' +
          ' day at home (Conclude Day) to allow the rebels to fight off The Space Marines and the last of the crawlers. ',
      );
    }
    text(' ');
    if (s.quest_aria === 18) {
      text(
        ' I should board the ICS Zephyr right away. I can use the old shuttle station entrance in The Palace district.  ',
      );
    }
    text(' ');
    if (s.quest_aria === 19) {
      html(
        ' Mordecai has been killed!<br><br>' +
          " All I have to do before the third republic can start its work is to bring Aria down to The Palace (Red Guard's Hall) where she'll address the council and The Great Houses. ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 18) {
    text(' ');
    if (s.disp_kym === 10) {
      text(
        ' Mr. Derwin tasked me with heading to Westside Slums and enter Watery Eyes. There, I need to go the tavern "Divine Juices" and ask for a prostitute called Hope Laurel. She might know something about those mercs who attacked me. ',
      );
    }
    text(' ');
    if (s.disp_kym === 11 || s.disp_kym === 12) {
      html(
        " I've spoken with Hope Laurel. She didn't provide me with enough intel to confirm that House Cyker had something to do with the mess at Grandwell House.  <br>" +
          '<br>' +
          ' She mentioned something about a warehouse in Watery Eyes belonging to House Cyker. A man, Frederik Amber, supposedly works there. Maybe I should check it out and see if I can find some incriminating evidence.  ',
      );
    }
    text(' ');
    if (s.disp_kym === 13) {
      text(
        " I've searched through the warehouse. I should report my sightings to Mr. Derwin and show him this ledger I found in an office inside the building. ",
      );
    }
    text(' ');
    if (s.disp_kym === 14) {
      html(
        " Mr. Derwin ordered me to attack an outpost in the docks, that's supposedly crawling with heavily armed Cyker guys.  <br>" +
          '<br>' +
          ' He gave me 3,500 dollars to buy armor and hire mercenaries. This will probably be a tough fight. ',
      );
    }
    text(' ');
    if (s.disp_kym === 15) {
      text(' The showdown in The Docks didn’t end well. I should report my failure to Mr. Derwin. ');
    }
    text(' ');
    if (s.disp_kym === 16) {
      text(
        ' I managed to thwart the goons in The Docks. I should report back to Mr. Derwin and bring him the good news. ',
      );
    }
    text(' ');
    s.tutorial = 0;
    text(' ');
  }
  text(' ');
  if (s.tutorial === 19) {
    text(' FREE ');
  }
  text(' ');
  if (s.tutorial === 20) {
    text(' ');
    if (s.quest_miche === 2) {
      html(
        ' Finding Adrienne is probably as easy as finding a needle in a hay-stack.<br><br>' +
          ' I could either start by asking her headmaster, Professor Hemme, or investigate her files in the public census at Town Hall (Hamilton Square).<br>' +
          '<br><strong>Note!</strong>' +
          ' I need to have Michelle assigned as a follower throughout this entire quest! ',
      );
    }
    text(' ');
    if (s.quest_miche >= 3 && s.quest_miche <= 5) {
      html(
        " I've spoken to Professor Hemme, who gave me permission to search Adrienne's room in the girls' dorm. <br>" +
          '<br> I can reach the dormitory from the Whitehaven exploration map. ',
      );
    }
    text('  ');
    if (s.quest_miche === 6) {
      html(
        ' The Belows. A catacomb system built centuries ago. Now home to bored students and witch cults. <br>' +
          '<br>' +
          " According To Faye, Adrienne's roommate, The Belows was Miss Keller's last hiding place before a group of men kidnapped her.<br>" +
          '<br>I can reach the Belows after 4pm, from the Whitehaven map, if Michelle is my assigned follower. ',
      );
    }
    text(' ');
    if (s.quest_miche === 7) {
      text(" Alright. The storage room. Need to head there and see if we can find Adrienne's old belongings. ");
    }
    text(' ');
    if (s.quest_miche === 8) {
      text(" I need to read through Adrienne's diary immediately and see if I can find any useful information.  ");
    }
    text(' ');
    if (s.quest_miche === 9) {
      html(
        " Adrienne's patron, and uncle, was sweet enough to sell her off to a timberlord after failing her exam. What a fine family. <br>" +
          '<br>' +
          " Considering Adrienne is a free-woman, we're talking foul play here. Maybe I can use that against her uncle somehow. <br>" +
          '<br> I could check the Town Hall (Hamilton Sq.) Census Records and see where he lives. ',
      );
    }
    text(' ');
    if (s.quest_miche === 10) {
      text(
        " I know where Patrick Keller, Adrienne's uncle, lives. Crystal Heights – on Emerald Island. I should prepare myself and head over there as quickly as possible. ",
      );
      if (s.credit <= 1499) {
        html(
          '<br><br>' +
            " Unfortunately, I'm still a low-class citizen. I need more Influence (1,500+) in order to pass the bridge to Emerald City.  ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_miche === 12) {
      html(
        " Michelle's friend has been taken to the harem of The Mad Preacher, a self-appointed governor in the lawless lands surrounding Preacher's Pond. <br>" +
          '<br>' +
          ' The Mad Preacher is a feared warlord. I should prepare myself if I decide to go there with the intention of freeing Adrienne.    ',
      );
    }
    text(' ');
    if (s.quest_miche === 1) {
      el('div', { id: 'wrapper2' }, () => {
        html(
          '<center><h3>QUEST STARTED: LOST GIRLS</h3></center><hr>' +
            ' I would do Michelle a great favor if I can find out what happened to her friend Adrienne. <br><br>' +
            '<strong>Journal updated!</strong>',
        );
        s.quest_miche = 2;
      });
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 21) {
    text(' ');
    if (s.westraiders !== 999) {
      text(
        ' Deal with the raiders in Westside district before another gang of adventurers solve the problem and collect the bounty. ',
      );
    } else {
      text(" Problem solved. Collect the bounty at Furry's tavern. ");
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 22) {
    text(' ');
    if (s.delivery1 <= 4) {
      html(
        " I've been asked to pick up some crates from Westside Assembly plant in Westside District and deliver them to Devious Tools in Whitehaven.  <br>" +
          '<br>' +
          " Devious Tools is open between 8 am and 5 pm. I'm able to deliver the crates between those hours. ",
      );
    } else {
      text(
        " I've delivered the crates of dildos to Miss Devious. I should return to Furry's Tavern when it's open and collect my pay. ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 23) {
    text(' ');
    if (s.delivery2 <= 3) {
      html(
        ' A strange professor gave me a task to collect denral mushrooms from the camorrah tunnels in Whitehaven. <br>' +
          "<br> I need to bluff my way inside. It's too heavily fortified to try anything else. <br><br>" +
          "I could steal a worker's overall from the less guarded barracks that lies on the opposite side of the street. That would considerably boost my chances of getting in.  ",
      );
    } else {
      text(" I've collected ");
      show(s.shrooms, '$shrooms');
      text(" mushroom specimens from the camorrah tunnels. I should return them to the professor at Furry's tavern. ");
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 24) {
    text(' ');
    if (s.quest_oldone === 1) {
      html(
        ' I should go look in my office and see if I can find that mysterious book containing the same pentagram as Professor Wolf carried while giving his lecture. <br>' +
          '<br><strong>Hint:</strong>' +
          ' View your office from the "Manage (Home)" section. Look at the office actions pane and see if there are any new buttons there. ',
      );
    }
    text(' ');
    if (s.quest_oldone === 3) {
      html(
        ' I should thoroughly read "The Prowler", a book I found in my <strong>Library</strong>' +
          ', if I want to know more about that strange symbol Professor Wolf carries all the time. ',
      );
    }
    text(' ');
    if (s.quest_oldone === 4) {
      html(
        " I've read the ramblings of a mad man, Atticus Leclerc. He wrote <em>The Prowler</em>" +
          ' back in 2475. It was a troublesome book, even if only one percent of it is true.  <br><br>' +
          ' Maybe I should investigate what happened to him. I think I can find some information about his whereabouts at the Town hall in Hamilton Square.  ',
      );
    }
    text(' ');
    if (s.quest_oldone === 5) {
      html(
        ' Atticus Leclerc died in a fire shortly after finishing <em>The Prowler</em>' +
          '. He had no next of kin and no parents or siblings alive.<br><br>' +
          " His last known residence was Doubloon Street in Crow's End. That's a fancy address. Maybe I should go and investigate it. ",
      );
    }
    text(' ');
    if (s.quest_oldone === 6) {
      html(
        " I've rid Atticus' old house from a horrifying abomination. There were no other leads inside the building.<br>" +
          '<br> Maybe I should just try to forget everything and continue living a normal life.<br><br>' +
          'If I decide to dig deeper, I could head over to Whitehaven Academy and ask Professor Wolf about his pentacle and how he got it.  ',
      );
    }
    text(' ');
    if (s.quest_oldone === 90) {
      text(
        ' The abomination bested me. I could return and finish him off, or just forget all about this horrifying experience. ',
      );
    }
    text(' ');
    if (s.quest_oldone >= 7 && s.quest_oldone !== 90 && s.quest_oldone !== 10) {
      html(
        " I've spoken to Nadarian Wolf. He knows about the prowler. It's obvious. He even offered me 1,000 dollars for the pentacle.  <br>" +
          "<br> A great mystery remains… Who was that charred creature underneath Leclerc's house? ",
      );
      s.quest_oldone = 10;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 25) {
    html(
      '<div id="wrapper2"> <center><h3>FIRE SHAKES COMFORTABLE NEIGHBOURHOOD</h3></center> <hr>' +
        " Four gentlemen were killed after a fire broke out in an outhouse early Saturday morning in north Crow's End. The group of people had a late dinner gathering, according to family members, and there are currently no suspicions of crime or other foul play.  <br>" +
        '<br>' +
        ' The flames were too intense to make positive IDs on the victims at first but later investigations confirmed the deaths of Maldar Hou, Atticus Leclerc, Tornas Wiladi, and Robert Fumbar. All men were either teachers or scientists connected to Whitehaven Academy. <br>' +
        '<br>' +
        " A burial ceremony will be held on Tuesday for Mr. Hou and Mr. Wiladi in Lunae Church, North Crow's End. </div>",
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 26) {
    text(' ');
    if (s.quest_nic === 6 || s.quest_nic === 5) {
      html(
        ' I have a chance to lay my hands on Nicole Boulay, a writer/journalist of exceptional wits. <br><br>' +
          ' She owes $3,200 to some hoodlums in The Docks. I could either pay them, persuade them to let her go or wipe them off from the surface of Raana. ',
      );
    }
    text(' ');
    if (s.quest_nic === 7 || s.quest_nic === 9) {
      text(" I've solved the problem with Nicole's creditors. I should bring her the good news. ");
    }
    text(' ');
    if (s.quest_nic === 8) {
      html(
        ' Jeff and his crew of brutes bested me and threw me out from their warehouse.  <br><br>' +
          ' I should return with reinforcements or better gear and finish them off! Then Nicole will be indebted to me for the rest of her life.  <br>' +
          '<br>',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 27) {
    text(' ');
    if (s.quest_rosita === 1) {
      html(
        'If I want to help Rosita, I should go and speak to her father in Marston Avenue.<br><br>' +
          'He and his family live on the upper floor of the old St. Christoper Armitage building.',
      );
    }
    text(' ');
    if (s.quest_rosita === 2) {
      text(
        "I've spoken to Hernando. The crew that's tormenting his family is holding out in the crime-infested neighborhood known as Stokke Hills.",
      );
    }
    text(' ');
    if (s.quest_rosita === 3) {
      text("I've solved the problem with Hernando's tormentors. I should give Rosita the good news.");
    }
    text('  ');
  }
  text(' ');
  if (s.tutorial === 28) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>MASSIVE COCK</h3></center><hr>' +
          " Your enormous manhood sports an impressive girth that'll surprise even the most experienced prostitute.  <br>" +
          "<br> This ability has a chance to lower your partner's <strong>WILLPOWER</strong>" +
          ' when engaging in any type of vaginal or anal intercourse. It will however also increase wear/tear and make it harder to satisfy petite partners who are not very inclined toward rough sex.  ',
      );
      s.tutorial = 0;
    });
  }
  text(' ');
  if (s.tutorial === 29) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>ALL IS WELL </h3></center><hr>' +
          " You're currently receiving a +15 bonus to all persuasion and seduction attempts with your primary slave, ",
      );
      show(s.girlname, '$girlname');
      html(
        '. This ability is active because: <br><ul> <li>She is not depressed.</li> <li>' +
          "She doesn't loathe you.</li> <li>You've not recently behaved badly toward her. </li> <li>" +
          'Her Respect for you is not negative.</li> <li>She has no rebellious thoughts.</li> <li>Her <strong>' +
          'WILLPOWER</strong> is Normal or lower.</li> </ul>',
      );
      s.tutorial = 0;
    });
  }
  text(' ');
  if (s.tutorial === 31) {
    text(' ');
    if (s.disp_nika === 7) {
      html(
        " House Cyker confiscated a shipment of holiday dresses destined for Nika's Clothes. Nikolai tasked me with getting them back to him. Preferably in a somewhat discrete manner. It's supposedly kept inside Cyker Shipping Holds – that towering building complex in the Docks.  <br>" +
          '<br>' +
          " My first task would be to find out where they're holding it. I should speak to Sergei Belov. I know where he lives (also in the Docks). He gets off at five in the afternoon. ",
      );
    }
    text(' ');
    if (s.disp_nika === 8) {
      html(
        " I've spoken to Sergei Belov. There are two ways to get inside Cyker's Shipping Hold. One is through a sealed-off tunnel in Stapleton Pond. The other is by forcing my way past the soldiers guarding the back door. <br>" +
          '<br> I should choose wisely and prepare myself for this obviously very dangerous heist. ',
      );
    }
    text(' ');
    if (s.disp_nika === 9) {
      html(
        " I found the holiday dresses inside Cyker's Shipping Hold!  <br><br>" +
          ' I should return to Nikolai and give him back his lost merchandise. ',
      );
    }
    text(' ');
    s.tutorial = 0;
    text(' ');
  }
  text(' ');
  if (s.tutorial === 32) {
    html(
      '<div id="wrapper2"> <center><h3>BANDIT SCOURGE</h3></center> <hr>' +
        ' Raiders in Marston Avenue keep disrupting food deliveries to southern Ikaanos. This negative balance will remain until someone wipes out all enemy targets in Fort Aboor in northeast Marston Avenue. <br>' +
        '<br>' +
        ' The food shortage has one positive effect: they double all incomes from farms and from selling food rations at the market. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 33) {
    text(' ');
    if (s.quest_valerie === 1) {
      html(
        " I should continue asking my friend about Valerie Borsow. She's seems like an interesting girl. <br>" +
          '<br>' +
          " (Valerie Borsow nights at Furry's &gt; Drinking &gt; Round 2 (20% chance of friend appearing) &gt; Socialize). ",
      );
    }
    text(' ');
    if (s.quest_valerie === 2) {
      html(
        " Hmm. Valerie's tattoos? A treasure map? Sounds interesting.  <br><br>" +
          " As she's strictly off-limits for customers, I need to purchase her from Furry if I want to study or question her further. I can ask Furry if she's for sale. ",
      );
    }
    text(' ');
    if (s.quest_valerie === 3) {
      text(" Valerie is currently waiting for me at Furry's Tavern. ");
    }
    text(' ');
    if (s.quest_valerie === 4) {
      html(
        ' I should "investigate" Valerie further and see if there\'s any truth to what my friend said. <br>' +
          "<br> Reach Affection Amiable+ and Ask about Valerie's Background. <br><br>" +
          ' You also need Valerie Borsow as an assigned Follower to continue her quest line. ',
      );
    }
    text(' ');
    if (s.quest_valerie === 5 || s.quest_valerie === 6) {
      html(" This is Valerie's latest tattoo: <br><br>");
      image(s.imgpath + 'Av41/tattoos.png');
      html('<br> Seems to be some kind of Aesir/tribalist-inspired symbols.  ');
      if (s.aca >= 65) {
        html(" They're easy to translate for a distinguished scholar like myself: <br><br>");
        hovertip(
          () => {
            html(
              '<center>Hidden map location unlocked! <br>Valerie Borsow must be assigned as a <br>' +
                'Follower.</center>',
            );
          },
          () => {
            html('<em>"Seek Fortune in The Grave of The Cursed One."</em>');
          },
        );
        text(' ');
        if (s.quest_valerie === 5) {
          s.quest_valerie = 6;
        }
        text(' ');
      } else {
        html(
          '<br><br><div class="red">Insufficient Academics skill (65)!</div><br>' +
            " Unfortunately, I'm not able to make any sense of them. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_valerie === 7) {
      text(" I've found the Tomb of The Cursed One. I wonder how I can open it. ");
    }
    text(' ');
    if (s.quest_valerie === 8) {
      text(" I've found the secret lever. I now have access to The Grave of The Cursed One. ");
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 34) {
    text(' ');
    if (s.wateryspec4 <= 1) {
      html(
        " I've heard an interesting rumor at Divine Juices concerning a valuable book that a certain Janus Geller is looking for. Mr. Geller is willing to pay up to a thousand dollars for its safe return. <br>" +
          '<br>' +
          " Right now, a group of punks are in possession of this book and they're holding out in an old office building here in Watery Eyes.  ",
      );
    }
    text(' ');
    if (s.wateryspec4 === 2) {
      html(
        " I've recovered the book from the punks. Now I just need to know where this Janus Geller lives. Maybe I should be discrete and not ask around too much? I could check the Town Hall census records as an alternative. <br>" +
          "<br> I better read everything I can find about him. Including this book I've just apprehended. ",
      );
      if (s.knowmurder === 1) {
        html("<br><br>I've now gone through his book. There's obviously a dog buried somewhere.");
      } else {
        text(' (Accessible through "Home > Library".)');
      }
      text(' ');
    }
    text(' ');
    if (s.wateryspec4 === 3) {
      html(
        " I've found out where Mr. Geller lives. A fancy house in Crow's End. Maybe I should return the book to him and collect my reward. <br>" +
          '<div class="tex8px"><br></div>' +
          " Those news reports gave some interesting information. Westside Raiders in The Crow's? Skyguard would've shot a wrool kitten if it got within 300 yards of that place. ",
      );
      if (s.knowmurder === 1) {
        html(
          '<br><div class="tex8px"><br></div>' +
            " After reading Prof. Geller's book, I've begun to question his innocence at that sham trial nine years ago.",
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 35) {
    html(
      '<div id="wrapper2"> <center><h3>DISTINGUISHED PROFESSOR CHARGED WITH HOMICIDE</h3></center>  <hr>' +
        " Professor Janus Geller, hailing from south Crow's End, was charged with homicide today at the High Court in Crystal Hills. <br>" +
        '<br>' +
        " It was earlier this month that two Skyguard Police officers found Prof. Geller covered in blood as he was fleeing from the home of Professor Marcus Wright in north Crow's End. <br>" +
        '<br>' +
        ' At an initial hearing, Prof. Geller responded to the charges against him with claims that he was not guilty, and that it was just an unfortunate coincidence involving roaming raiders from the Westside Slums.</div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 36) {
    html(
      '<div id="wrapper2"> <center><h3>PROFESSOR GELLER CLEARED OF ALL CHARGES</h3></center> <hr>' +
        " Janus Geller, hailing from south Crow's End, was found not guilty today by the three judges of Crystal Hills' High Court. <br>" +
        '<br>' +
        " It was earlier this month that two Skyguard Police officers found Prof. Geller covered in blood as he was fleeing from the home of Prof. Marcus Wright in north Crow's End. <br>" +
        '<br>' +
        " The esteemed judges ruled in favor of Prof. Geller's innocence, and accepted Prof. Geller's statement that he and his friend Prof. Wright were attacked by Westside Raiders at the home of Mr. Wright. All charges against Prof. Geller were dropped, clearing him of any wrongdoing.</div>",
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 37) {
    text(' ');
    if (s.quest_bro === 0) {
      html(
        ' What really happened to my brother? Maybe I should investigate the office and see if I can find anything that might shed a light on his disappearance. <br>' +
          '<br>',
      );
      if (s.invhold <= 4) {
        html(
          '<strong>NOTE!</strong><br>This is a Tier2+ subscriber-only quest.<br><strong>Status:</strong> <em>' +
            'Disabled.</em> ',
        );
      } else {
        text(
          'I did see a rather peculiar red note book lying on one of the bookshelves a couple of days ago (Go to Manage >' +
            ' Manage house > Office icon on the house layout map > Clues).',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_bro === 1) {
      html(
        'I found an old note book from my brother while digging through some leftover papers on his desk. He had marked it with an "H" – the insignia of our future Great House we dreamed about founding together when we were younger. <br>' +
          '<br><strong><em>' +
          'Place the book in your personal library by navigating to Manage Home &gt; Office and then click on the red book placed on one of your bookshelves.</em>' +
          '</strong> ',
      );
    }
    text(' ');
    if (s.quest_bro === 2) {
      html(
        "I have my brother's book right here. I should read it immediately.<br><br><strong><em>" +
          'Access owned books by navigating to Home &gt; Library.</em></strong>',
      );
    }
    text(' ');
    if (s.quest_bro === 3) {
      html(
        "I've read my brother's book and I know exactly what place he's referring to. It's in Stokke Hills. <br>" +
          '<br>' +
          "I've marked the CLUBHOUSE on my map just to be on the safe side. I should gear up and head out to Westside, go through Marston Avenue, and then navigate down to the dangerous Stokke neighborhood from there.",
      );
    }
    text(' ');
    if (s.quest_bro === 4) {
      text(' ');
      if (s.ownbrobook2 >= 2) {
        html(
          " I've read the book. My brother might still be alive. That's good news. He writes that he wants me to prepare his return by building up our family name again. <br>" +
            "<br> There's also been a runner spotted outside the family house. I should check my mailbox. ",
        );
      } else {
        html(
          " I've found the cache. It contained my father's old revolver and an interesting book written by my brother. <br>" +
            '<br> I should read it – maybe I can find some clues about his whereabouts.  ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_bro === 5) {
      html(
        " I've just received a letter from the jailor in Hamilton. There's a slave there that is obviously mine – another 'inheritance' from my brother.  <br>" +
          '<br>' +
          " I'll have to visit Hamilton Jail (between 6 a.m. and 10 p.m.) and check out what's going on. Maybe she knows something about my brother. ",
      );
    }
    text(' ');
    if (s.quest_bro === 6) {
      html(
        ' I should befriend Miss Dunham and ask her more about my brother. <br><br> Reach <strong>' +
          'Affection Amiable or higher</strong>' +
          " with your brother's old slave to unlock special dialogue options in her Interact menu (Talk&gt;Ask something&gt;About my brother). ",
      );
    }
    text(' ');
    if (s.quest_bro === 7) {
      html(
        ' I should head to the borderlands of Marston Swamps and visit The Orphanage.  <br><br>' +
          ' Maybe either Lydia Swanson or the proprietress, Mrs. Ardbegger, know something about my missing brother – as he was obviously occupied with "a task" related to the Orphanage right before his disappearance. <br>' +
          '<br><strong>Special dialogues/scenes</strong> if Miss Dunham is an assigned Follower. ',
      );
    }
    text(' ');
    if (s.quest_bro === 8) {
      text(' I should speak to Miss Lydia Swanson and ask about my brother. ');
    }
    text(' ');
    if (s.quest_bro === 9) {
      text(
        " There's something my brother wanted from that island, just two hundred yards west from the Orphanage. I should investigate it thoroughly.  ",
      );
    }
    text(' ');
    if (s.quest_bro === 10) {
      html(
        " The island didn’t reveal much about my brother's whereabouts. I've copied some strange writings found in the basement of an old pumping station, however. Maybe I could ask someone at The Historical Society in Whitehaven about this.  <br>" +
          "<br> A very vague clue but it's all I got right now. ",
      );
    }
    text(' ');
    if (s.quest_bro === 11) {
      text(
        " The academists at The Historical Society didn’t know much about the writings either. Worst case scenario – they're just raider gibberish. A Dead End. I could just leave it as it is or talk to this Stacey girl up at Crow's End. ",
      );
    }
    text(' ');
    if (s.quest_bro >= 12 && s.quest_bro <= 14) {
      html(
        " I've spoken to Stacey. She'll translate the writings and deliver the manuscript to Redhaven. It'll take anywhere from 24-48 hours.  <br>" +
          "<br><strong>Hint:</strong> <em>Try exiting and entering your House if Stacey doesn't show up!</em> ",
      );
    }
    text(' ');
    if (s.quest_bro === 15) {
      text(
        " I have Stacey's deciphered version of the Marston Swamps hieroglyphs. It's a key to start up some form of machinery, or open a lock. ",
      );
    }
    text(' ');
    if (s.quest_bro >= 11 && s.quest_bro <= 20) {
      text(' ');
      if (s.atlow === 1) {
        html(
          '<br><br>' +
            " I also have that Mr. Atlow guy to look up. Maybe there's something about him at the Town Hall in Hamilton Square. ",
        );
      }
      text(' ');
      if (s.atlow === 2) {
        html(
          '<br><br>' +
            " I have Mr. Atlow's address. Maybe I could check out his current (or former?) residence for clues. ",
        );
      }
      text(' ');
      if (s.atlow === 3) {
        html("<br><br> I've also picked up an interesting letter at Mr. Atlow's apartment. ");
        if (s.quest_bro <= 14) {
          text(
            "There's something missing, however. I need to solve the puzzle with the hieroglyphs before continuing.",
          );
        } else {
          text(
            "It seems my brother was a part of the missing Atlow Expedition. I'll have to let this sink in for a couple of days. I could check up on Stacey in about a week's time and see if she's found anything new regarding this matter.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_bro === 21) {
      text(
        " I've just spoken to a neighbor of Stacey McClung. She seems to have been taken by the authorities. I should check her status at Town Hall in Hamilton Square.  ",
      );
    }
    text(' ');
    if (s.quest_bro === 22) {
      text(
        " According to the magistrate, Stacey McClung is up for sale at The Gallery (Slave Market) in Crystal Heights. I must get her out of there before she's sold to another slavemaster.  ",
      );
    }
    text(' ');
    if (s.quest_bro === 23) {
      text(
        ' I have saved Stacey from the Slave Market in Crystal Heights. I should take her back home and talk to her about what happened. ',
      );
    }
    text(' ');
    if (s.quest_bro === 24) {
      html(
        " Someone obviously didn’t like having Stacey digging around asking questions about the things we've encountered so far when investigating my brother.  <br>" +
          '<br>' +
          " I should talk to her again when I'm ready to continue this quest (Interact &gt; Ask Something). <br>" +
          '<br> (Requires Stacey to have <strong>Affection Amiable+</strong> and <strong>no Anger</strong>). ',
      );
    }
    text(' ');
    if (s.quest_bro === 25) {
      html(
        " We need additional information regarding Mr. Atlow and the location we uncovered in Atlow's letter. <br>" +
          '<br> I should bring Stacey as a <strong>Follower</strong>' +
          " to the Historical society in Whitehaven when I'm ready. Wearing a formal suit might enhance my presence. ",
      );
    }
    text(' ');
    if (s.quest_bro === 26) {
      text(
        " I should head over to Town Hall, with Stacey as an assigned Follower, and look up Mrs. Wernadskiy's address.  ",
      );
    }
    text(' ');
    if (s.quest_bro === 27) {
      text(" We've found the address. Maybe it's time for a visit? ");
    }
    text(' ');
    if (s.quest_bro === 28) {
      html(
        ' We were approached by a strange "envoy", obviously sent by Iryna Wernadskiy. Someone must\'ve informed her about Stacey asking around at the Historical Society. <br>' +
          '<br> I and Stacey have been invited to her mansion at The Palace district. ',
      );
      if (s.credit <= 9999) {
        html(
          '<br><br> My <strong>Influence</strong>' +
            " is insufficient to visit The Palace district. I should be able to head there with the envoy's letter of invitation, however. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_bro >= 29 && s.quest_bro <= 37) {
      text(' ');
      t.left = 37 - s.quest_bro;
      html(
        " I have spoken to Iryna Wernadska who will reveal the location of Gendrel's Drift in return for organizing an expedition that includes two of her associates.  <br>" +
          "<br> There will be a vessel at Darkmere Port, ready to take us to Gritter's Cove ",
      );
      if (t.left === 0) {
        el('strong', {}, () => {
          text('today between ');
          if (s.clock === 1) {
            text('08:00-14:00');
          } else {
            text('8 am and 2 pm');
          }
        });
      } else {
        text('in ');
        show(t.left, '_left');
        text(' days');
      }
      text(
        '. I should equip, train and prepare a powerful crew. Stacey must also be assigned as a Follower for this quest. ',
      );
    }
    text(' ');
    if (s.quest_bro === 38) {
      html(
        " We have arrived at Gritter's Cove. The expedition will depart tomorrow – I should arrange accommodations at The Sultan's Cup for me and my Followers. <br>" +
          '<br><strong>OPTIONAL:</strong>' +
          " I can also interact with the rest of the crew at the Sultan's Cup tonight if I feel I have enough energy. ",
      );
    }
    text(' ');
    if (s.quest_bro === 39) {
      text(" The expedition is ready to take off (Gritter's Cove Map > Expedition). ");
    }
    text(' ');
    if (s.quest_bro >= 40 && s.quest_bro <= 42) {
      text(
        ' The expedition is underway! I should observe and take notes of everything I find that could be of importance. ',
      );
    }
    text(' ');
    if (s.quest_bro === 43) {
      text(
        " I've found Joseph. I was too late. There are still questions that need to be answered, however. I should head back to Camp Zero as soon as possible.  ",
      );
    }
    text(' ');
    if (s.quest_bro >= 44) {
      text(" We're currently heading back toward Ikaanos. I hope Mrs. Wernadska can shed more light over this mess.  ");
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 38) {
    html(
      ' It would help taking out those space marines if I could get pass a high-tech door leading down to their water pump.  <br>' +
        '<br>' +
        "Moritz provided me with a yellow powder that's strong enough to make all of them docile and sick. <br>" +
        '<br> Only problem is I need to hack the door if I want to reach that pump. ',
    );
  }
  text(' ');
  if (s.tutorial === 39) {
    html(
      '<div id="wrapper2"> <center><h3>BUSINESS DISRUPTIONS</h3></center> <hr>' +
        ' Your business incomes may be negatively affected by The Dockyard Punks. You can either take them out or pay the gang a fee to make them leave your shipments alone. <br>' +
        '<br> The Dockyard Punks can be found as an enemy icon in The Docks district. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 40) {
    text(' ');
    if (s.quest_yid === 1) {
      text(
        ' A young girl inside the temple of Yidhra mentioned a strange passageway deeper inside the temple. Maybe I should check it out? ',
      );
    }
    text(' ');
    if (s.quest_yid === 3) {
      text(
        " I've found an interesting book on a rotting corpse deep down in the caverns under Kasey's Park. I should head back home and read it thoroughly. ",
      );
    }
    text(' ');
    if (s.quest_yid === 4) {
      text(" I've read Frederik Amber's notebook. He mentions that Professor Nadarian Wolf is, or was, his mentor. ");
      if (s.aca_work >= 1) {
        text("My dear colleague. Who could've guessed?");
      }
      text(
        " I could visit him at The Academy in Whitehaven and show him this book. I'm sure he would be interested to learn what happened to his apprentice.  ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 41) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>THE GOLAN COLONY SHIP</h3></center><hr>' +
          ' A massive colony ship destined to land on Raana in 2292. Its mission was to settle the Haalu badlands and exploit the abundant natural resources offered by the large tarpits there.  <br>' +
          '<br>' +
          ' The ship had begun its 2-year journey to Raana when The Severance shut down the Celassi Portal. <br>' +
          '<br> The Golan Ship carried 45,215 colonists.    ',
      );
      s.tutorial = 0;
    });
  }
  text(' ');
  if (s.tutorial === 42) {
    text(' ');
    if (s.pq[6] === 4) {
      text(
        "I've been tasked by the traders of Redhaven to deal with a delivery problem. I could either attack the heavily armed highwaymen in Preacher's Pond or speak to the owners of Imogen's Trade Depot about strengthening their defenses.",
      );
    }
    text(' ');
    if (s.pq[6] === 5) {
      text(
        "I have solved the highwaymen problem. Tendstim packs will now be considerably cheaper and I have an ammo pack to pick up at Walton's Smithery.",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 43) {
    html(
      '<div id="wrapper2"> <center><h3>DISTINGUISHED COUPLE DIES IN MOTOR ACCIDENT</h3></center>  <hr>' +
        ' Yesterday, tragedy struck at Hamilton Square as two horse-drawn carts and a military-class petrol buggy departing from the Crystal Hills Fort collided, resulting in several fatalities. <br>' +
        '<br>' +
        " According to an official statement from the ISPD, the driver of the buggy, Sergeant Hoombar Eikhart, lost control of his vehicle after it malfunctioned and collided at high speed into two carts heading down from Crow's End. A total of three individuals were killed instantly, and another two subsequently perished at Leia Hospital after failing to respond to Tendstim treatments. <br>" +
        '<br>' +
        ' According to government sources, this is believed to be the deadliest recorded traffic accident to have occurred in Ikaanos since the Ladicus tragedy in Westside, march 2nd, 2455. <br>' +
        '<br>' +
        ' Among the deceased were the highly esteemed Professor Leebar Winton and his wife, Sofia Winton, whose distinguished estate now falls to their two children, Leia and Joseph.  </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 44) {
    text(' ');
    if (s.oldone2 === 2) {
      text(
        " I have received a letter from Miss Leia Winton in Crow's End. She wants me to visit her at Golden Trout Lane and speak about a discrete matter that she won't mention in writing. ",
      );
    }
    text(' ');
    if (s.oldone2 === 4) {
      html(
        ' I have spoken to Miss Winton whose brother, Joseph, has gone missing. According to his sister, Joseph began acting strange ever since he got in contact with a group calling themselves "The Void Seekers". <br>' +
          '<br>' +
          " Miss Winton said that Joseph spent the last two years at her family's rundown estate on Avonmore Island. I can reach Avonmore by taking the ferry at Darkmere (Kasey's Park &gt; Leave City &gt; Imogen's &gt; Preacher's Pond).   ",
      );
    }
    text(' ');
    if (s.oldone2 >= 5 && s.oldone2 <= 8) {
      html(
        " I've reached Avonmore island and begun the exploration of the old Winton estate. I should search through each room thoroughly. <br>" +
          '<br>',
      );
    }
    text(' ');
    if (s.oldone2 <= 10) {
      text(' ');
      if (s.oldone2 === 9) {
        html(
          " I've found Joseph Winton. Or at least what's left of him. I should bring the bad news to Miss Leia Winton in Crow's End. <br>" +
            '<br>',
        );
      }
      text(' ');
      if (s.oldone3 === undefined && s.oldone2 === 9) {
        text(
          " I do believe that this house carries more secrets than Joseph's corpse. What the hell happened here? Why did he live under such deplorable conditions? ",
        );
      } else {
        text(' ');
        if (s.oldone3 <= 1) {
          text(
            " I've also found an interesting diary locked inside a vault downstairs. Maybe I should investigate its contents to find out what really happened on Avonmore Island (The book can be found in your Library). ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.oldone3 === 2) {
      text(
        ' I\'ve read Joseph Winton\'s diary. I should find out where these "gatherings" took place. First step would be to visit the Town Hall and check the address of James Thorndike. ',
      );
    }
    text(' ');
    if (s.oldone3 === 3 || s.oldone3 === 4) {
      text(" I've found the address of James Thorndike. It's in Hamilton Square. ");
    }
    text(' ');
    if (s.oldone3 === 5) {
      text(
        " Professor Wolf! I knew he was involved somehow. I don’t know if I should confront him again, but that seems the only viable option right now. What the hell's going on? ",
      );
    }
    text(' ');
    s.tutorial = 0;
    text(' ');
  }
  text(' ');
  if (s.tutorial >= 45 && s.tutorial <= 59) {
    el('div', { id: 'wrapper2' }, () => {
      if (s.tutorial === 45) {
        text(' ');
        if (s.workroo >= 0) {
          html(
            '<h3><center><strong>- ABBOT ROO\'S GENERAL STORE –</strong></center></h3><hr><div class="row">' +
              ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> $25<br> <strong>' +
              'Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
              'Age:</strong> 18 or 19<br> <strong>Status:</strong> Convict, Slave or Servant <strong>' +
              'Risks:</strong> <div class="green">Low</div> </div> </div><br>' +
              " Working at Roo's General store is a relatively mindless assignment that'll not cost your slave any significant stamina. Abbot Roo only accepts teenage girls! <br>" +
              '<br>' +
              " Risks are low, but a girl is not completely safe from Abbot Roo's hungry eyes, especially if he's having a bad day. <br>" +
              "<br> There's a 5% chance a girl increases her Discipline (cap: 50) while working at this location. ",
          );
          if (t.npc.girlid === 47) {
            html(
              '<br><br><strong>Note!</strong> Assigning Evelyn to this location will drop her <strong>' +
                'Happiness (-2/day, down to 20)</strong> and <strong>Affection (-1/day, down to Neutral)</strong>' +
                ' toward you.  ',
            );
          }
          text(' ');
        } else {
          html('<center> <em><strong>This place has not been discovered yet!</strong></em> </center>');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 46) {
        text(' ');
        if (s.workdevi >= 0) {
          html(
            '<h3><center><strong>- DEVIOUS TOOLS –</strong></center></h3><hr><div class="row">' +
              ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> $50<br> <strong>' +
              'Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
              'Age:</strong> 18-26*<br> <strong>Status:</strong> Convict, Slave, Servant <strong>Risks:</strong>' +
              ' <div class="red">High!</div> </div> </div><br>' +
              ' Working at Devious tools affects both the mind and body in many ways. A girl must endure prodding customers, spontaneous orgies and the cruelty from Miss Devious herself. <br>' +
              '<br>' +
              ' Only a slave or servant with very high Corruption will appreciate working here. The perverted acts your girl will have to endure also require a special mindset.  <br>' +
              '<br><strong><em>' +
              'You CANNOT apply an NPC here unless her Corruption is 50+ or if her WILLPOWER is 9 or lower.</em>' +
              '</strong><br><br>' +
              ' Risks involve oral wear, anal wear, vaginal wear, nipple wear, Health and Willpower deterioration as well as and Happiness and Affection losses if her Corruption is below 50. <br>' +
              '<br>' +
              ' While Miss Devious only accepts workers that are below the age of 27, an exceptionally beautiful woman (80+) above that age is still welcome to apply at this location. ',
          );
        } else {
          html('<center> <em><strong>This place has not been discovered yet!</strong></em> </center>');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 47) {
        text(' ');
        if (s.workbook >= 0) {
          html(
            '<h3><center><strong>- SECRET GARDEN BOOK STORE –</strong></center></h3><hr><div class="row">' +
              ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> $25<br> <strong>' +
              'Hours:</strong> 8.15 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
              'Age:</strong> 18+<br> <strong>Risks:</strong> <div class="red">Special</div> </div> </div><br>' +
              " Working at Mrs. Bouchard's quaint little boutique is a rather special experience – selling teas, trinkets and all kinds of books; but also hanging out with a very peculiar crowd of other girls – little Everette, proud Maria and the mysterious Elsa.  <br>" +
              "<br> Risks involve increased Willpower and heightened Escape risk if your slave's Anger is <em>" +
              'Upset</em> or worse. ',
          );
        } else {
          html('<center> <em><strong>This place has not been discovered yet!</strong></em> </center>');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 48) {
        text(' ');
        if (s.workwalton >= 0) {
          html(
            '<h3><center><strong>- WALTON\'S SMITHERY –</strong></center></h3><hr><div class="row">' +
              ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> $20<br> <strong>' +
              'Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
              'Age:</strong> Any<br> <strong>Risks:</strong> <div class="green">None</div> </div> </div><br>' +
              " Mr. Walton has offered you, a fellow soldier, a chance to employ one of your slaves as an ammunition's sorter. You believe he's doing this just to be kind, and the task would probably not be very taxing for the girl in question. <br>" +
              '<br>' +
              " There are no risks involved, other than increased Exhaustion due to the mindless work down in Walton's cellar. ",
          );
          if (s.merce6 === 1) {
            text('Sitting next door to Bud Walton might not add to the pleasantness either.');
          }
          text(' ');
        } else {
          el('center', {}, () => {
            html('<em><strong>This place has not been discovered yet!</strong></em> ');
            if (s.walthire === undefined) {
              html(
                '<br><br> Creation background prerequisites not met. <br>' +
                  ' This job assignment is permanently disabled. ',
              );
            }
          });
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 49) {
        text(' ');
        if (s.worknika >= 0) {
          html(
            '<h3><center><strong>- NIKA\'S CLOTHING STORE –</strong></center></h3><hr><div class="row">' +
              ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> $30<br> <strong>' +
              'Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
              'Age:</strong> Any<br> <strong>Risks:</strong> <div class="green">None</div> </div> </div><br>' +
              ' The proud Russian Nikolai offers one of your slaves the opportunity to work in sales, including customer support, administration and other store duties. <br>' +
              '<br>' +
              " There's a 15% daily chance that a girl will increase her Charisma while working at this location, up to a maximum of 60. <br>" +
              '<br> There are no special risks involved – Nikolai doesn’t treat his employees as slaves. ',
          );
        } else {
          html('<center> <em><strong>This place has not been discovered yet!</strong></em> </center>');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 50) {
        text(' ');
        t.ca = 150;
        text(' ');
        t.sing = 0;
        text(' ');
        t.presti = 0;
        text(' ');
        if (t.traitextro >= 51) {
          t.ca += 30;
        }
        text(' ');
        if (t.npc.actnpc === s.firstwife && s.credit >= 10000) {
          t.ca += 50;
        }
        text(' ');
        if (t.npc.singing >= 120) {
          text(' ');
          t.sing += 350;
          text(' ');
        } else if (t.npc.singing >= 100) {
          text(' ');
          t.sing += 200;
          text(' ');
        } else if (t.npc.singing >= 75) {
          text(' ');
          t.sing += 150;
          text(' ');
        } else if (t.npc.singing >= 60) {
          text(' ');
          t.sing += 100;
          text(' ');
        } else if (t.npc.singing >= 25) {
          text(' ');
          t.sing += 50;
          text(' ');
        }
        text(' ');
        if (t.npc.prest >= 2000) {
          text(' ');
          t.presti += 350;
          text(' ');
        } else if (t.npc.prest >= 1000) {
          text(' ');
          t.presti += 200;
          text(' ');
        } else if (t.npc.prest >= 750) {
          text(' ');
          t.presti += 150;
          text(' ');
        } else if (t.npc.prest >= 500) {
          text(' ');
          t.presti += 100;
          text(' ');
        } else if (t.npc.prest >= 250) {
          text(' ');
          t.presti += 50;
          text(' ');
        }
        text(' ');
        t.ca += t.sing;
        text(' ');
        t.ca += t.presti;
        text(' ');
        if (s.workgolden >= 0) {
          html('<h3><center><strong>- THE GOLDEN DRAGON (PERFORMER) –</strong></center></h3><hr>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'questright padd70left future tex18px' }, () => {
              html('<strong>Daily income:</strong> $');
              show(t.ca, '_ca');
              html('<br><strong>Hours:</strong> 6 p.m. to 11 p.m.<br>');
            });
            html(
              '<div class="questleft future tex18px"> <strong>Age:</strong> 16+<br> <strong>Risks:</strong>' +
                ' <div class="green">Low</div> </div>',
            );
          });
          html(
            '<br>' +
              ' Working as a performer at the Golden Dragon is an honorable assignment. It does require some class and training, however. To qualify, the following four requirements must be met: <br>' +
              '<div class="tex8px"><br></div> • <strong>Shy trait:</strong> ',
          );
          if (t.traitextro >= 25) {
            html('<div class="green">No.</div>');
          } else {
            html('<div class="red">Yes.</div>');
          }
          html('<br> • <strong>Beauty:</strong> ');
          if (t.beauty >= 60) {
            html('<div class="green">60+.</div>');
          } else {
            html('<div class="red">60+.</div>');
          }
          html('<br> • <strong>Charisma:</strong> ');
          if (t.charisma >= 60) {
            html('<div class="green">60+.</div>');
          } else {
            html('<div class="red">60+.</div>');
          }
          html('<br> • <strong>Dancing <em>or</em> Performance:</strong> ');
          if (t.av_dancing >= 70 || t.av_per >= 70) {
            html('<div class="green">70+.</div>');
          } else {
            html('<div class="red">70+.</div>');
          }
          html('<br><br><strong>BONUS MODIFIERS</strong><br> • <strong>Prestige bonus:</strong> ');
          if (t.presti >= 1) {
            el('div', { class: 'green' }, () => {
              text('+$');
              show(t.presti, '_presti');
              text('.');
            });
          } else {
            text('+$0.');
          }
          html('<br> • <strong>Singing skill bonus:</strong> ');
          if (t.sing >= 1) {
            el('div', { class: 'green' }, () => {
              text('+$');
              show(t.sing, '_sing');
              text('.');
            });
          } else {
            text('+$0.');
          }
          html('<br> • <strong>Is First Wife and Influence is 10,000+:</strong> ');
          if (t.npc.actnpc === s.firstwife && s.credit >= 10000) {
            html('<div class="green">Yes (+$50).</div>');
          } else {
            html('<div class="red">No.</div>');
          }
          text(' ');
          if (t.npc.singing >= 25) {
            text(' ');
          } else {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            text(" Singing skill isn't good enough to earn any additional income (Singing 25+). ");
          }
          html(
            '<br><br><strong>EFFECTS</strong><br> • A 15% daily chance to increase Performance (cap: 90).<br>' +
              ' • A 5% daily chance to increase Dancing (cap: 90).<br>' +
              ' • A 15% daily chance to increase Singing (cap: 80).<br>' +
              ' • A 15% daily chance to increase CHARISMA (cap: 80).<br>' +
              ' • A 15% daily chance to increase WILLPOWER (cap: 30).<br>' +
              ' • A 15% daily chance to increase Prestige, if Performance is 80+, and <em>if</em>' +
              ' either CHARISMA or BEAUTY is 80+.<br>' +
              ' • A 30% daily chance to increase Prestige, if Singing is 90+, and <em>if</em>' +
              ' either CHARISMA or BEAUTY is 80+. ',
          );
        } else {
          html('<center> <em><strong>This place has not been discovered yet!</strong></em> </center>');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 51) {
        html('<center> <em><strong>This place has not been discovered yet!</strong></em> </center>');
      }
      text(' ');
      if (s.tutorial === 52) {
        el('h3', {}, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              text('- ');
              if (t.sex === 0) {
                text('HOUSE MAID');
              } else {
                text('FOOTMAN');
              }
              text(' –');
            });
          });
        });
        html('<hr>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright padd70left future tex18px"> <strong>Daily income:</strong> None<br> <strong>' +
              'Hours:</strong> Special<br> </div>',
          );
          el('div', { class: 'questleft future tex18px' }, () => {
            html('<strong>Age:</strong> Any<br><strong>Status requirement:</strong> ');
            if (t.npc.sex === 0) {
              html('Servant or lower, <em>or</em> family members.');
            } else {
              text('Mercenaries or lower.');
            }
            html('<br><strong>Risks:</strong><div class="green">None</div>');
          });
        });
        html('<br> Assigning ');
        show(t.girlname, '_girlname');
        text(' as a ');
        if (t.sex === 0) {
          text('house maid');
        } else {
          text('footman');
        }
        text(' will always keep ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(' at home, accessible if you should require other services. <br><br> A ');
        if (t.sex === 0) {
          text('house maid');
        } else {
          text('footman');
        }
        text(
          " adds additional opulence to your household's status, which means an increased Influence yield (+2) per day. This yield is doubled if ",
        );
        show(t.girlname, '_girlname');
        text(' wears a ');
        if (t.sex === 0) {
          text('maid dress');
        } else {
          text("footman's suit");
        }
        html('. <br><br><strong>EFFECTS:</strong><br>');
        el('li', {}, () => {
          text('A 15% daily chance to increase ');
          show(t.girlnames, '_girlnames');
          text(' Domestic skill up to a maximum of 60.');
        });
        el('li', {}, () => {
          text('A 10% daily chance to increase ');
          show(t.girlnames, '_girlnames');
          text(' Discipline up to a maximum of 60.');
        });
        if (t.npc.traitperf <= 24) {
          el('li', {}, () => {
            text('A 30% daily chance to decrease ');
            show(t.girlnames, '_girlnames');
            text(' Sloppy Trait by one point per day if either ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' Affection toward you is Soulmate+, <em>or</em> if ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' Fear is 6+ <em>or</em> if ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' Respect is 25+.');
          });
        }
        text(' ');
        if (t.sex === 0) {
          el('li', {}, () => {
            text('All daily chances are doubled if ');
            show(t.girlname, '_girlname');
            text(' wears a maid dress.');
          });
        }
        text(' ');
        if (t.sex === 0) {
          html(
            '<br>' +
              ' There are no personal risks involved other than what her Master might decide happens during breaks. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 53) {
        html(
          '<h3><center><strong>- GARDENER –</strong></center></h3><hr><div class="row">' +
            ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> Special<br>' +
            ' <strong>Hours:</strong> Special<br> </div> <div class="questleft future tex18px"> <strong>' +
            'Age:</strong> Any<br> <strong>Risks:</strong> <div class="green">None</div> </div> </div><br>' +
            " Assigning an NPC to garden duty boosts your Garden's income based on his or her Gardening skill. It's a full-time assignment but the NPC will be accessible throughout the day if you should require other services. <br>" +
            '<br><strong>Gardening 1-24:</strong> +0% income.<br><strong>Gardening 25-49:</strong>' +
            ' +25% income.<br><strong>Gardening 50-74:</strong> +50% income.<br><strong>' +
            'Gardening 75-129:</strong> +100% income.<br><strong>Gardening 130:</strong> +200% income. <br><br>' +
            " There's a daily <strong>15% chance</strong>" +
            " to increase the NPC's Gardening skill by one point, up to a maximum of 80. Assigning him or her to the Administration and Domestic Program at the Academy can further boost Gardening skill.  ",
        );
      }
      text(' ');
      if (s.tutorial === 54) {
        t.dmg = 0;
        if (s.faction.ikaanos.control <= 29) {
          text(' ');
          t.dmg = 5;
          text(' ');
          if (s.faction.ikaanos.control <= 19) {
            t.dmg += 5;
          }
          text(' ');
          if (s.faction.ikaanos.control <= 9) {
            t.dmg += 5;
          }
          text(' ');
          if (s.faction.ikaanos.control <= 0) {
            t.dmg += 20;
          }
          text(' ');
          if (t.npc.melee >= 50) {
            t.dmg -= 2;
          }
          text(' ');
          if (t.npc.melee >= 40 && t.npc.meleepower >= 1) {
            text(' ');
            t.dmg -= t.npc.meleepower;
            text(' ');
          }
          text(' ');
          if (t.npc.ranged >= 40 && t.npc.rangedpower >= 1) {
            text(' ');
            t.dmg -= t.npc.rangedpower;
            text(' ');
          }
          text(' ');
          if (t.npc.survival >= 60) {
            t.dmg -= 5;
          }
          text(' ');
          if (t.npc.armorwear === 'leather' || t.npc.armorwear === 'hleather' || t.npc.armorwear === 'padded') {
            t.dmg -= 3;
          }
          text(' ');
          if (t.npc.armorwear === 'combat' || t.npc.armorwear === 'duraplate' || t.npc.armorwear === 'weave') {
            t.dmg -= 5;
          }
          text(' ');
          if (
            t.npc.armorwear === 'wega' ||
            t.npc.armorwear === 'hulc' ||
            t.npc.armorwear === 'stealth' ||
            t.npc.armorwear === 'aet'
          ) {
            t.dmg -= 15;
          }
          text(' ');
          if (s.diff >= 3) {
            t.dmg += 8;
          }
          text(' ');
          if (s.diff <= 2) {
            t.dmg = -15;
          }
          text(' ');
          if (s.diff <= 1) {
            t.dmg = 0;
          }
          text(' ');
          if (t.dmg <= 0) {
            t.dmg = 0;
          }
          text(' ');
        }
        html('<h3><center><strong>- SCAVENGER –</strong></center></h3><hr>');
        el('div', { class: 'row' }, () => {
          html(
            '<div class="questright padd70left future tex18px"> <strong>Daily income:</strong> Special<br>' +
              ' <strong>Hours:</strong> 8 a.m. to 4.30 p.m.<br> </div>',
          );
          el('div', { class: 'questleft future tex18px' }, () => {
            html('<strong>Age:</strong> Any<br><strong>Req. Affection:</strong> ');
            if (t.npc.masterlove >= 20) {
              text('Uninterested+');
            } else {
              html('<div class="red">Uninterested+</div>');
            }
            html('<br>');
          });
        });
        html(
          '<br>' +
            " Assigning an NPC as Scavenger will accumulate a daily batch of Merchandise – based on the scavenger's Survival, INTELLIGENCE and traits.  <br>" +
            '<br>',
        );
        if (setup.raanaModuleEnabledV16146('scavenger')) {
          html(
            '<strong>Dexterity multiplier:</strong>' +
              ' the final Merchandise amount is multiplied by one step for every 13 Dexterity. DEX 65 gives x5; DEX 130 gives x10. This multiplier affects Merchandise only, not Tendstims, Energy Cells, Durasteel or Artifacts.',
          );
        }
        html(
          '<br><br> The <strong>Scavenger trait</strong>' +
            ' guarantees an extra +3 Merchandise and a small chance (10%) to bring home something extra valuable like tendstims, energy cells or other stuff. <br>' +
            '<br>' +
            ' A Scavenger with the Techie Trait and Survival 60+ also has a chance (15%) to bring in extra tendstims and energy cells. <br>' +
            '<br>' +
            ' A Scavenger with the Nerd Trait and Survival 60+ also has a chance (15%) to bring in artifacts of all types. <br>' +
            '<br><strong>RISKS</strong><br>' +
            ' If City Control drops below 30, a Scavenger risks getting injured based on his or her equipment and skills. <br>' +
            '<br> Right now, ',
        );
        show(t.npc.girlnames, '_npc.girlnames');
        text(' injury risks are  ');
        if (t.dmg <= 5) {
          html('<div class="green">very low.</div>');
        } else if (t.dmg <= 14) {
          html('<strong>relatively low.</strong> ');
        } else if (t.dmg <= 24) {
          html('<div class="red">high!</div>');
        } else {
          html('<div class="red">extremely high!</div>');
        }
        html('<br><strong>Potential Health loss (max):</strong> ');
        if (t.dmg >= 1) {
          text('-');
        }
        show(t.dmg, '_dmg');
        text('. ');
        s.tutorial = 0;
        text(' ');
      }
      text(' ');
      if (s.tutorial === 55) {
        t.dis = 1;
        if (t.npc.masterlove >= 20) {
          text(' ');
          if (t.npc.discipline >= 40) {
            t.dis += 1;
          }
          text(' ');
          if (t.npc.discipline >= 60) {
            t.dis += 1;
          }
          text(' ');
          if (t.npc.traitartisan >= 51) {
            t.dis += 2;
          }
          text(' ');
          if (t.npc.aback8 === 3) {
            t.dis += 1;
          }
          text(' ');
        }
        html('<h3><center><strong>- JANITOR –</strong></center></h3><hr>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'questright padd70left future tex18px' }, () => {
            html('<strong>Hours:</strong> Special<br>');
            el('strong', {}, () => {
              text('Disrepair (');
              show(t.girlname, '_girlname');
              text('):');
            });
            text(' -');
            show(t.dis, '_dis');
            html('/day<br>');
          });
          html(
            '<div class="questleft future tex18px"> <strong>Age:</strong> Any<br> <strong>Risks:</strong>' +
              ' <div class="green">Low</div> </div>',
          );
        });
        html(
          "<br> A janitor's main duty is to decrease your household's <strong>Disrepair</strong>" +
            " value. A low Disrepair keeps you from losing Influence. It'll also make Materialistic NPCs happier and remove squalor effects.  <br>" +
            '<br>' +
            ' A janitor with high Discipline will restore additional Disrepair, as long as Affection is Uninterested+. <br>' +
            '<br>' +
            ' Be warned, however. A convict or slave assigned as janitor has a daily sabotage chance (1-2 points) if his or her Affection is Unfriendly or Anger is 3+. This effect is only active if the NPC has Willpower 60+ and a Kindness below 60. <br>' +
            '<br>' +
            ' A janitor with Discipline 60+ also has a daily 16% chance to increase his or her Workaholic trait value (+1). ',
        );
      }
      text(' ');
      if (s.tutorial === 56) {
        t.accountskill = 0;
        t.accountskill += t.npc.int;
        t.accountskill += t.npc.discipline;
        t.accountskill += t.npc.admin;
        t.accountskill += t.npc.traitwork;
        t.accountskill /= 4;
        t.accountskill = Math.round(t.accountskill);
        if (t.npc.status <= 2) {
          t.accountskill -= 5;
        }
        if (t.npc.traitrel === 8 && t.npc.devotion >= 60) {
          t.accountskill += 10;
        }
        t.acceff = 0;
        if (t.busshow >= 50) {
          text(' ');
          if (t.accountskill <= 19) {
            text(' ');
            t.acceff -= 15;
            text(' ');
          }
          text(' ');
          if (t.accountskill >= 25) {
            text(' ');
            t.acceff = s.cleanbus;
            text(' ');
          }
          text(' ');
          if (t.accountskill >= 25 && t.accountskill <= 39) {
            text(' ');
            t.acceff *= 0.03;
            text(' ');
          }
          text(' ');
          if (t.accountskill >= 40 && t.accountskill <= 59) {
            text(' ');
            t.acceff *= 0.04;
            text(' ');
          }
          text(' ');
          if (t.accountskill >= 60 && t.accountskill <= 79) {
            text(' ');
            t.acceff *= 0.1;
            text(' ');
          }
          text(' ');
          if (t.accountskill >= 80 && t.accountskill <= 94) {
            text(' ');
            t.acceff *= 0.2;
            text(' ');
          }
          text(' ');
          if (t.accountskill >= 95 && t.accountskill <= 119) {
            text(' ');
            t.acceff *= 0.3;
            text(' ');
          }
          text(' ');
          if (t.accountskill >= 120) {
            text(' ');
            t.acceff *= 0.35;
            text(' ');
          }
          text(' ');
          t.lasteff = t.acceff;
          text(' ');
          t.lasteff *= 0.45;
          text(' ');
          if (t.npc.girlid === 21) {
            t.acceff += t.lasteff;
            text(' ');
            t.special = true;
          }
          text(' ');
          if (t.npc.girlid === 28 && t.npc.traitperf >= 25) {
            t.acceff += t.lasteff;
            text(' ');
            t.special = true;
          }
          text(' ');
          t.acceff = Math.round(t.acceff);
          text(' ');
          t.lasteff = Math.round(t.lasteff);
          text(' ');
        }
        html('<h3><center><strong>- ACCOUNTANT –</strong></center></h3><hr>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'questright padd70left future tex18px' }, () => {
            html('<strong>Daily income:</strong> Special<br><strong>Hours:</strong> Special<br>');
            el('strong', {}, () => {
              text('Est. skill (');
              show(t.npc.girlname, '_npc.girlname');
              text('):');
            });
            text(' ');
            show(t.accountskill, '_accountskill');
            text(' (');
            if (t.acceff >= 0) {
              text('+$');
              print(setup.formatNumber(t.acceff));
            } else {
              text('-$15');
            }
            html(')<br>');
          });
          html(
            '<div class="questleft future tex18px"> <strong>Age:</strong> Any<br> <strong>Risks:</strong>' +
              ' <div class="green">None</div> </div>',
          );
        });
        html(
          '<br>' +
            ' An accountant is the backbone of every serious household – especially if its aim is to build a business empire. An accountant will contribute with his or her skills to boost income and lower maintenance at higher levels.  <br>' +
            '<br>' +
            " An accountant's skill is determined by his or her (INTELLIGENCE + Discipline + Administration + Workaholic Trait Value)/4. It is further modified by: <br>" +
            '<br><li><strong>Convict or Slave status:</strong> -5.</li><li><strong>' +
            'Muslim with Devotion 60+:</strong> +10.</li>',
        );
        if (t.special === true) {
          html('<br> This NPC has a natural talent for accounting (+$');
          show(t.lasteff, '_lasteff');
          text('). ');
        } else if (t.npc.girlid === 28 && t.npc.traitperf <= 24) {
          html(
            '<br>' +
              " Adrienne has a natural talent for accounting but won't receive any bonuses until her Sloppy Trait is removed. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 57) {
        html('<h3><center><strong>- GUARD -</strong></center></h3><hr>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'questright padd70left future tex18px' }, () => {
            html('<strong>Daily income:</strong> Special<br><strong>Hours:</strong> Special <br>');
            el('strong', {}, () => {
              text('Guard power (');
              show(t.girlname, '_girlname');
              text('):');
            });
            text(' ');
            show(t.myguard, '_myguard');
            html('<br><strong>Guard power (Total):</strong> ');
            show(s.guardpool, '$guardpool');
            html('<br>');
          });
          el('div', { class: 'questleft future tex18px' }, () => {
            html(
              '<strong>Age:</strong> Any<br><strong>Risks:</strong><div class="red">High</div><br><strong>' +
                'Req. Affection:</strong> ',
            );
            if (t.npc.masterlove >= 20) {
              text('Uninterested+');
            } else {
              html('<div class="red">Uninterested+</div>');
            }
            html('<br>');
          });
        });
        html(
          '<br>' +
            ' An assigned guard is always ready to save their household from external threats and to keep unruly servants from escaping. <br>' +
            '<br> A guard adds his or her <em>Guard value</em>' +
            ' to the household Guard Pool. A guard value is calculated based on a number of factors such as age, body type, sex, combat skills, traits, equipment and Affection towards the household. <strong>' +
            'Note</strong>' +
            ' that an adult Guard with Health below 20 has a temporary -2 penalty applied to his or her Guard value. <br>' +
            '<br>' +
            ' Except for simpler weapons such as knives, staffs, spears and pipe guns, a guard also needs at least 40+ in his or her corresponding <strong>' +
            "equipped weapon skill</strong> to utilize that weapon's bonus.    ",
        );
        if (s.wrool >= 6) {
          html('<br><br> You currently have a ');
          el('strong', {}, () => {
            text('domesticated ');
            if (s.measure === 1) {
              text('80+ kg');
            } else {
              text('180-pound');
            }
            text(' wrool cat');
          });
          text(' in your household (Guard power: +5, Food rations: -3/day). ');
        }
        html('<br><br>');
        t.meleep = t.npc.meleepower;
        if (t.npc.melee >= 40 && t.npc.meleeweapon === 'spear' && (t.npc.dayblock === 16 || t.npc.dayblock === 17)) {
          t.meleep += 2;
          t.spear = true;
        }
        html('<strong>EQUIPMENT</strong><br>');
        show(t.girlnames, '_girlnames');
        text(' equipment currently applies the following modifiers to ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' Guard Power:<br><br> • <strong>Melee weapons:</strong> +');
        show(t.meleep, '_meleep');
        if (t.spear === true) {
          text(' (Spear: bonus +2 for Melee skill 40+)');
        }
        html('.<br> • <strong>Ranged weapons:</strong> +');
        show(t.npc.rangedpower, '_npc.rangedpower');
        html('.<br> • <strong>Armor:</strong> +');
        show(t.npc.armorpower, '_npc.armorpower');
        html(
          '.<br><br><strong>GUARD POWER LEVELS</strong><br> • <strong>0-5:</strong> Amateur.<br> • <strong>' +
            '6-10:</strong> Average.<br> • <strong>11-15:</strong> Good.<br> • <strong>16-24:</strong>' +
            ' Professional.<br> • <strong>25+:</strong> Fortress.<br><br>',
        );
      }
      text(' ');
      if (s.tutorial === 58) {
        t.captainskill = 0;
        t.captainskill += t.npc.ranged;
        t.captainskill += t.npc.melee;
        t.captainskill += t.npc.discipline;
        t.captainskill += t.npc.traitwarrior;
        t.captainskill /= 4;
        t.captainskill = Math.round(t.captainskill);
        if (t.npc.willpower <= 29) {
          t.captainskill -= 15;
        }
        if (t.npc.age <= 16) {
          t.captainskill -= 15;
        }
        if (t.npc.body <= 2) {
          t.captainskill -= 10;
        }
        if (t.npc.traitwarrior >= 70) {
          t.captainskill += 15;
        }
        html('<h3><center><strong>- CAPTAIN –</strong></center></h3><hr>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'questright padd70left future tex18px' }, () => {
            html('<strong>Daily income:</strong> Special<br><strong>Hours:</strong> 8 a.m. to 4.30 p.m.<br>');
            el('strong', {}, () => {
              text('Captain skill (');
              show(t.npc.girlname, '_npc.girlname');
              text('):');
            });
            text(' ');
            show(t.captainskill, '_captainskill');
            html('<br>');
          });
          el('div', { class: 'questleft future tex18px' }, () => {
            html(
              '<strong>Age:</strong> Any<br><strong>Risks:</strong><div class="red">High</div><br><strong>' +
                'Req. Affection:</strong> ',
            );
            if (t.npc.masterlove >= 20) {
              text('Uninterested+');
            } else {
              html('<div class="red">Uninterested+</div>');
            }
            html('<br>');
          });
        });
        html(
          '<br>' +
            " Assigning an NPC as captain adds his or her Guard value to the Guard Pool. A captain will actively train other assigned guards' <strong>" +
            'Ranged and Melee combat skills (cap: 80)</strong> and also increase their <strong>' +
            'Discipline (cap: 80)</strong>' +
            '. The chances of increasing those skills/attributes are modified by: <br><br><li>The <strong>' +
            "Captain skill</strong> (see below).</li><li>The <strong>Captain's Fame</strong> (see below).</li>" +
            "<li><strong>The Captain's age is 35+:</strong> +10.</li><li><strong>" +
            "The Captain's Salary is 25%+ above Required Salary:</strong> +10.</li><li><strong>" +
            "If a guard's skill/attribute already is 50+:</strong> -20.</li><li><strong>" +
            'If a guard has the Pacifist Trait:</strong> -20.</li><li><strong>' +
            "The Captain's Salary is below Required Salary:</strong> -10.</li><li><strong>" +
            'The Captain has the Sloppy Trait:</strong> -10.</li><br><strong>CAPTAIN SKILL</strong><br>' +
            " The Captain's overall skill is determined by his or her (Ranged + Melee + Discipline + Warrior Trait Value)/4. The skill is further modified by: <br>" +
            '<br><li><strong>Age 16 or younger:</strong> -15.</li><li><strong>' +
            'Petite or Very Petite body type:</strong> -10.</li><li><strong>WILLPOWER below 30:</strong>' +
            ' -15.</li><li><strong>Warrior Trait Value is 70+:</strong> +15.</li><br><strong>FAME</strong> ',
        );
        if (t.npc.warfame <= 14) {
          html('<br>');
          show(t.girlname, '_girlname');
          text(' is a nobody. ');
          if (t.sex === 0) {
            text(
              "The girl's serious lack of experience negatively affects her chances (-15) to increase your other guards' Melee and Ranged weapon skills. ",
            );
          } else {
            text(
              " His rather unimpressive feats will negatively affect his chances (-15) at raising your guard's Melee and Ranged weapon skills. ",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.npc.warfame >= 15 && t.npc.warfame <= 149) {
          html('<br>');
          show(t.girlname, '_girlname');
          text(" has done a few deeds and fought several battles. It's not enough to give ");
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' any chance bonuses while training other assigned guards, however. ');
        }
        text(' ');
        if (t.npc.warfame >= 150 && t.npc.warfame <= 599) {
          html('<br>');
          show(t.girlname, '_girlname');
          text(" is a well-known figure in Ikaanos' warrior community. ");
          if (t.sex === 0) {
            text('She receives a +10 chance bonus');
          } else {
            text('He receives a +10 chance bonus');
          }
          text(' to all training rolls when educating your other guards.   ');
        }
        text(' ');
        if (t.npc.warfame >= 600) {
          html('<br>');
          show(t.girlname, '_girlname');
          text(' is a paragon of war. ');
          if (t.sex === 0) {
            text('She receives a +20 chance bonus');
          } else {
            text('He receives a +20 chance bonus');
          }
          text(' to all training rolls when educating other assigned guards.   ');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 59) {
        t.suitability = 0;
        t.suitability += t.npc.melee;
        t.suitability += t.npc.willpower;
        t.suitability += t.npc.traitwarrior;
        if (t.npc.age <= 16) {
          t.suitability -= 15;
        }
        if (t.npc.body <= 2) {
          t.suitability -= 10;
        }
        if (t.npc.traitwarrior >= 70) {
          t.suitability += 15;
        }
        t.suitability /= 4;
        t.suitability = Math.round(t.suitability);
        el('h3', {}, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              text('- ');
              if (t.npc.sex === 1) {
                text('GLADIATOR');
              } else {
                text('GLADIATRIX');
              }
              text(' –');
            });
          });
        });
        html('<hr>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'questright padd70left future tex18px' }, () => {
            html('<strong>Daily income:</strong> Special<br><strong>Hours:</strong> All<br>');
            el('strong', {}, () => {
              text('Suitability (');
              show(t.npc.girlname, '_npc.girlname');
              text('):');
            });
            text(' ');
            show(t.suitability, '_suitability');
            html('<br>');
          });
          el('div', { class: 'questleft future tex18px' }, () => {
            html(
              '<strong>Age:</strong> 13+<br><strong>Risks:</strong><div class="red">Very high</div><br><strong>' +
                'Assigned NPCs:</strong> ',
            );
            show(s.arenanpcs, '$arenanpcs');
            text('/');
            show(s.maxarenanpcs, '$maxarenanpcs');
            html('<br>');
          });
        });
        html(
          "<br> You're able to relocate up to six of your female NPCs to the <strong><em>" +
            'Crystal Hills Arena Gladiatrix School (CHAGS)</em></strong>' +
            ". CHAGS is a very popular boarding camp for girls, run by diligent masters who've tuned female bodies to perfection for the past two centuries. <br>" +
            '<br> Having ',
        );
        show(t.npc.girlname, '_npc.girlname');
        html(
          " assigned to The Arena will cost $125/day and noticeably limit her interactions until she's recalled. <br>" +
            '<br><strong>EFFECTS:</strong><br><ul> <li>' +
            'A 15% daily chance to increase Melee combat up to a maximum of 80.</li> <li>' +
            'A 10% daily chance to increase Ranged combat up to a maximum of 60.</li> <li>' +
            'A 10% daily chance to increase Discipline up to a maximum of 100.</li> <li>' +
            'A 15% daily chance to increase DEXTERITY up to a maximum of 80.</li> <li>' +
            'A 15% daily chance to increase STRENGTH up to a maximum of 65.</li> <li>' +
            'A 15% daily chance to decrease Kindness down to a minimum of 14.</li> <li>' +
            'Up to a 20% chance to decrease Weight, based on body type and Traits.</li> <li>' +
            'Girls with the Bloodthirsty trait have a 100% daily chance to increase Happiness up to a maximum of 80.</li>' +
            ' </ul><br><strong>NOTE!</strong>' +
            " Effects are based on a girl's Suitability score. A score around 50 is seen as a median value, applicable for the chance numbers above. <br>" +
            '<br><strong>ARENA CAP:</strong><br><li><strong>15,000+ Influence:</strong> +1 NPC slot.</li><li>' +
            '<strong>50,000+ Influence:</strong> +1 NPC slot.</li><li><strong>100,000+ Influence:</strong>' +
            ' +1 NPC slot.</li>',
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial >= 1060 && s.tutorial <= 1070) {
    el('div', { id: 'wrapper2' }, () => {
      if (s.tutorial === 1060) {
        t.stuff = 0;
        t.skill = t.npc.int;
        t.skill += t.npc.discipline;
        if (t.npc.traitwork >= 80) {
          t.skill += 10;
        }
        t.skill /= 2;
        t.skill = Math.round(t.skill);
        if (t.npc.respect >= 30 || t.npc.afraid >= 40 || t.npc.traitpure <= 24 || t.npc.willpower <= 9) {
          text(' ');
          t.willpowerdown = true;
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        if (
          t.npc.willpower >= 40 &&
          t.npc.traitpure >= 40 &&
          t.npc.afraid <= 39 &&
          t.npc.respect <= 29 &&
          t.npc.traitnymfo <= 50 &&
          t.npc.traitperv <= 50 &&
          t.npc.traitpure >= 25
        ) {
          text(' ');
          t.willpowerup = true;
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        if (t.npc.likesadist <= 10) {
          text(' ');
          t.likesadistdown = true;
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        if (t.npc.likesadist >= 60) {
          text(' ');
          t.likesadistup = true;
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        if (t.npc.traitnymfo >= 60 || t.npc.traitperv >= 80) {
          text(' ');
          t.sexup = true;
          text(' ');
          t.vanilladown = true;
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        if (t.npc.traitpure >= 60 || t.npc.kind >= 70) {
          text(' ');
          t.kindup = true;
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        if (t.npc.sex === 1 || t.npc.likesadist >= 90) {
          text(' ');
          if (t.npc.traitnymfo >= 60 || t.npc.traitperv >= 70 || t.npc.likesadist >= 60) {
            text(' ');
            t.usesex = true;
            text(' ');
            t.stuff += 1;
            text(' ');
          }
          text(' ');
        }
        if (t.npc.traitpure >= 60 && t.npc.likesadist <= 10) {
          text(' ');
          t.pureup = true;
          text(' ');
          if (t.npc.traitvanilla >= 80) {
            t.vanillaup = true;
          }
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        if (t.npc.melee >= 100) {
          text(' ');
          t.warriorup2 = true;
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        if (t.npc.ranged >= 100) {
          text(' ');
          t.warriorup3 = true;
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        if (t.npc.traitwork >= 90 || t.npc.discipline >= 90) {
          text(' ');
          t.disciplineup = true;
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        if (t.npc.traitwork >= 90 || t.npc.traitbrawler >= 90 || t.npc.str >= 85 || t.npc.traitwarrior >= 70) {
          text(' ');
          t.fysup = true;
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        if (t.npc.discipline <= 29 && t.npc.traitwork <= 50) {
          text(' ');
          t.disciplinedown = true;
          text(' ');
          t.stuff += 1;
          text(' ');
        }
        el('h3', {}, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              text('- SLAVE ');
              if (t.npc.sex === 1) {
                text('MASTER');
              } else {
                text('MISTRESS');
              }
              text(' –');
            });
          });
        });
        html('<hr>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'questright padd70left future tex18px' }, () => {
            html('<strong>Daily income:</strong> None<br><strong>Hours:</strong> All<br>');
            el('strong', {}, () => {
              text('Skill (');
              show(t.npc.girlname, '_npc.girlname');
              text('):');
            });
            text(' ');
            show(t.skill, '_skill');
            html('<br>');
          });
          html(
            '<div class="questleft future tex18px"> <strong>Age:</strong> 18+<br> <strong>Risks:</strong>' +
              ' <div class="green">Low</div><br> </div>',
          );
        });
        html(
          '<br>' +
            ' You can assign any number of slaves and convicts to an active slave master, who is your aide in training and forming slavery-bound subjects. <br>' +
            '<br> Slaves are assigned to their Master in the <em>House rules</em>' +
            ' section. You can have a maximum of <strong>three</strong>' +
            ' active slave masters in your household.   <br><br>',
        );
        el('div', { class: 'uppernocut' }, () => {
          el('strong', {}, () => {
            show(t.npc.girlnames, '_npc.girlnames');
            text(' template effects');
          });
        });
        html('<br>');
        if (t.stuff >= 1) {
          text(' ');
          if (t.likesadistdown === true) {
            html('<li><div class="red">Decreases Corruption.</div> (Min: 10). </li>');
          }
          text(' ');
          if (t.likesadistup === true) {
            el('li', {}, () => {
              html('<div class="green">Increases Corruption.</div> (Cap: ');
              show(t.npc.likesadist, '_npc.likesadist');
              text('). ');
            });
          }
          text(' ');
          if (t.disciplinedown === true) {
            html('<li><div class="red">Decreases Discipline.</div> (Min: 10).</li>');
          }
          text(' ');
          if (t.disciplineup === true) {
            html('<li><div class="green">Increases Discipline.</div> (Cap: 70).</li>');
          }
          text(' ');
          if (t.sexup === true) {
            html('<li><div class="green">Increases Oral and Vaginal skill.</div> (Cap: 80).</li>');
          }
          text('  ');
          if (t.kindup === true) {
            html('<li><div class="green">Increases Kindness.</div> (Cap: 80)</li>');
          }
          text(' ');
          if (t.vanilladown === true) {
            html('<li><div class="red">Decreases Vanilla Trait.</div></li>');
          }
          text(' ');
          if (t.vanillaup === true) {
            html('<li><div class="green">Increases Vanilla Trait.</div></li>');
          }
          text(' ');
          if (t.pureup === true) {
            html('<li><div class="green">Increases Pure Trait.</div></li>');
          }
          text(' ');
          if (t.warriorup2 === true) {
            html('<li><div class="green">Increases Melee Combat skills</div> (Cap: 70).</li>');
          }
          text(' ');
          if (t.warriorup3 === true) {
            html('<li><div class="green">Increases Ranged Combat skills</div> (Cap: 70).</li>');
          }
          text(' ');
          if (t.fysup === true) {
            html('<li><div class="green">Increases STR and DEX.</div> (Cap: 60/70).</li>');
          }
          text(' ');
          if (t.willpowerup === true) {
            el('li', {}, () => {
              html('<div class="green">Increases Willpower.</div> (Cap: ');
              show(t.npc.willpower, '_npc.willpower');
              text(').');
            });
          }
          text(' ');
          if (t.willpowerdown === true) {
            html('<li><div class="red">Decreases Willpower.</div> (Min: 4).</li>');
          }
          text(' ');
          if (t.usesex === true) {
            el('li', {}, () => {
              html('<div class="red">Will use non-kin slaves sexually.</div> (');
              show(t.girlname, '_girlname');
              text(': +2 Happiness/day).');
            });
          }
          text(' ');
        } else {
          html('<li>None!</li>');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 1061) {
        text(' ');
        if (s.slote === 0) {
          t.slote = s.mch.yardslot5;
        }
        text(' ');
        if (s.slote === 1) {
          t.slote = s.mch.yardslot1;
        }
        text(' ');
        if (s.slote === 2) {
          t.slote = s.mch.yardslot2;
        }
        text(' ');
        if (s.slote === 3) {
          t.slote = s.mch.yardslot3;
        }
        text(' ');
        if (s.slote === 4) {
          t.slote = s.mch.yardslot4;
        }
        text(' ');
        if (s.slote === 7) {
          t.slote = s.mch.yardslot7;
        }
        text(' ');
        if (s.slote === 8) {
          t.slote = s.mch.yardslot8;
        }
        text(' ');
        if (s.slote === 9) {
          t.slote = s.mch.yardslot9;
        }
        text(' ');
        if (s.slote === 10) {
          t.slote = s.mch.yardslot10;
        }
        text(' ');
        if (s.slote === 11) {
          t.slote = s.mch.yardslot11;
        }
        text(' ');
        if (s.slote === 20) {
          t.slote = s.mch.yardslot20;
        }
        text(' ');
        delete s.slote;
        text(' ');
        if (
          t.slote.type !== 3 &&
          t.slote.type !== 14 &&
          t.slote.type !== 15 &&
          t.slote.type !== 16 &&
          t.slote.type !== 17
        ) {
          html('<h3><center><strong>- INACTIVE SLOT! –</strong></center></h3><hr> The current yard slot "');
          show(t.slote.name, '_slote.name');
          text('" has no active assignments! ');
        } else {
          el('h3', {}, () => {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('- ');
                el('div', { class: 'uppernocut' }, () => {
                  show(t.slote.name, '_slote.name');
                });
                text(' –');
              });
            });
          });
          html('<hr>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'questright padd70left future tex18px' }, () => {
              html('<strong>Daily income:</strong> Special.<br>');
              if (t.slote.type === 3) {
                html(' <strong>Hours:</strong> 8:30 am to 4:30 pm.<br><strong>Foreman:</strong> ');
                show(t.slote.other3, '_slote.other3');
                text(' (');
                show(t.slote.other4, '_slote.other4');
                html(').<br>');
              }
              text(' ');
              if (t.slote.type === 14) {
                html(' <strong>Hours:</strong> Special.<br><strong>Barkeeper:</strong> ');
                show(t.slote.other3, '_slote.other3');
                html('.<br>');
              }
              text(' ');
              if (t.slote.type === 15) {
                html(' <strong>Hours:</strong> All.<br>');
                t.rm = t.slote.other7;
                t.rm *= 0.5;
                t.rm = Math.round(t.rm);
                html('<strong>RM Bonus:</strong> +');
                show(t.rm, '_rm');
                html('.<br>');
              }
              text(' ');
              if (t.slote.type === 16) {
                html(' <strong>Hours:</strong> All.<br>');
                t.rm = t.slote.other7;
                t.rm *= 0.5;
                t.rm = Math.round(t.rm);
                html('<strong>Bonus:</strong> +');
                show(t.rm, '_rm');
                html('.<br>');
              }
              text(' ');
              if (t.slote.type === 17) {
                html(' <strong>Hours:</strong> All.<br>');
                t.rm = t.slote.other7;
                t.rm *= 0.5;
                t.rm = Math.round(t.rm);
                html('<strong>Bonus:</strong> +');
                show(t.rm, '_rm');
                html('.<br>');
              }
            });
            el('div', { class: 'questleft future tex18px' }, () => {
              html('<strong>Age:</strong> 18+<br>');
              if (t.slote.type === 15) {
                html(' <strong>Current workers:</strong> ');
                show(t.slote.other5, '_slote.other5');
                html('/50.<br>');
              } else if (t.slote.type === 16) {
                html(' <strong>Current workers:</strong> ');
                show(t.slote.other5, '_slote.other5');
                html('/75.<br>');
              } else if (t.slote.type === 17) {
                html(' <strong>Current workers:</strong> ');
                show(t.slote.other5, '_slote.other5');
                html('/75.<br>');
              } else {
                html(' <strong>Current workers:</strong> ');
                show(t.slote.other2, '_slote.other2');
                html('/7.<br>');
              }
              html(' <strong>Risks:</strong><div class="green">Low</div><br>');
            });
          });
          html('<br>');
          if (t.slote.type === 15) {
            text(' Assigning ');
            show(t.girlname, '_girlname');
            text(' as a ranch master to ');
            show(t.slote.name, '_slote.name');
            text(' adds ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' Discipline, Administration and Gardening to the output modifier pool (RM Bonus). ');
          }
          text(' ');
          if (t.slote.type === 16 || t.slote.type === 17) {
            text(' Assigning ');
            show(t.girlname, '_girlname');
            text(' as a foreman to ');
            show(t.slote.name, '_slote.name');
            text(' adds ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' Discipline, Administration and Science to the output modifier pool (Bonus). ');
          }
          text(' ');
          if (t.slote.type === 3) {
            html(
              " While it's not necessary to appoint a foreman to have an active output from this location, an assigned foreman has the potential to greatly increase efficiency (yield) based on his or her INTELLIGENCE (= Foreman skill).      <br>" +
                '<br>' +
                ' An existing workshop automatically enables the foreman assignment under the NPC Menu &gt; Jobs &gt; City Properties section. <br>' +
                '<br>' +
                " You can only produce Tech points if you have an assigned foreman with a Foreman skill that's 50+.  <br>" +
                '<br><strong>PROCESSING EFFECTS</strong><ul> <li><strong>Foreman skill 60+:</strong>' +
                ' (Gold +0.5%, Durasteel +0.8%, Scrap +8%, Fasteners +4%, Cloth +5%, C-boards +2%).</li> <li><strong>' +
                'Foreman skill 90+:</strong>' +
                ' (Gold +1.5%, Durasteel +1.5%, Scrap +12%, Fasteners +14%, Cloth +10%, C-boards +5%).</li> <li>' +
                '<strong>Foreman skill 120+:</strong>' +
                ' (Gold +2%, Durasteel +2%, Scrap +20%, Fasteners +20%, Cloth +15%, C-boards +10%).</li> </ul>' +
                '<strong>MANUFACTURING EFFECTS (cumulative)</strong><ul> <li><strong>Foreman skill below 20:</strong>' +
                ' Production points (-15%).</li> <li><strong>Foreman skill 30+:</strong>' +
                ' Production points (+ number of assigned workers).</li> <li><strong>Foreman skill 60+:</strong>' +
                ' Production &amp; Tech points (+5%).</li> <li><strong>Foreman skill 90+:</strong>' +
                ' Production &amp; Tech points (+6%).</li> <li><strong>Foreman skill 120+:</strong>' +
                ' Production &amp; Tech points (+7%).</li> </ul><strong>SWEATSHOP EFFECTS (cumulative)</strong><ul>' +
                ' <li><strong>Foreman skill 30+:</strong> Income (+5%).</li> <li><strong>Foreman skill 60+:</strong>' +
                ' Income (+8%).</li> <li><strong>Foreman skill 90+:</strong> Income (+10%).</li> <li><strong>' +
                'Foreman skill 120+:</strong> Income (+12%).</li> </ul><strong>OTHER EFFECTS (cumulative)</strong>' +
                '<ul> <li>' +
                '[MANUFACTURING] Installing a Fusion Reactor (Home&gt;Modules) boosts Production &amp; Tech point gains by 15%.</li>' +
                ' <li>' +
                '[MANUFACTURING] The business competence trait [MC] boosts Production &amp; Tech point gains by 8%.</li>' +
                ' </ul>',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 1062) {
        text(' ');
        if (s.slote === 0) {
          t.slote = s.mch.yardslot5;
        }
        text(' ');
        if (s.slote === 1) {
          t.slote = s.mch.yardslot1;
        }
        text(' ');
        if (s.slote === 2) {
          t.slote = s.mch.yardslot2;
        }
        text(' ');
        if (s.slote === 3) {
          t.slote = s.mch.yardslot3;
        }
        text(' ');
        if (s.slote === 4) {
          t.slote = s.mch.yardslot4;
        }
        text(' ');
        if (s.slote === 7) {
          t.slote = s.mch.yardslot7;
        }
        text(' ');
        if (s.slote === 8) {
          t.slote = s.mch.yardslot8;
        }
        text(' ');
        delete s.slote;
        text(' ');
        if (t.slote.type !== 3 && t.slote.type !== 14) {
          html('<h3><center><strong>- INACTIVE SLOT! –</strong></center></h3><hr> The current yard slot "');
          show(t.slote.name, '_slote.name');
          text('" has no active assignments! ');
        } else {
          el('h3', {}, () => {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('- ');
                el('div', { class: 'uppernocut' }, () => {
                  show(t.slote.name, '_slote.name');
                  text(' (');
                  if (t.slote.type === 3) {
                    text('foreman');
                  } else {
                    text('barkeeper');
                  }
                  text(')');
                });
                text(' –');
              });
            });
          });
          html('<hr>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'questright padd70left future tex18px' }, () => {
              html('<strong>Daily income:</strong> Special.<br>');
              if (t.slote.type === 3) {
                html(' <strong>Hours:</strong> 8:30 am to 4:30 pm.<br><strong>Foreman:</strong> ');
                show(t.slote.other3, '_slote.other3');
                text(' (');
                show(t.slote.other4, '_slote.other4');
                html(').<br>');
              }
              text(' ');
              if (t.slote.type === 14) {
                html(' <strong>Hours:</strong> Special.<br><strong>Barkeeper:</strong> ');
                show(t.slote.other3, '_slote.other3');
                html('.<br>');
              }
            });
            el('div', { class: 'questleft future tex18px' }, () => {
              html('<strong>Age:</strong> 12+<br><strong>Current workers:</strong> ');
              show(t.slote.other2, '_slote.other2');
              html('/7.<br><strong>Risks:</strong><div class="green">None</div><br>');
            });
          });
          html('<br>');
          if (t.slote.type === 3) {
            text(' Assigning ');
            show(t.girlname, '_girlname');
            text(' as foreman to ');
            show(t.slote.name, '_slote.name');
            text(' adds ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' INTELLIGENCE to the output modifier pool. ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 1063) {
        html(
          '<h3><center><strong>- CARPENTER\'S HELPER –</strong></center></h3><hr><div class="row">' +
            ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> $40<br> <strong>' +
            'Hours:</strong> 8:30 am to 4 pm. <br> </div> <div class="questleft future tex18px"> <strong>' +
            'Age:</strong> 12+.<br> <strong>Risks:</strong> Medium.<br> </div> </div><br>' +
            " Working at Mr. Kai's Furniture store involves heavy lifting, cleaning, helping the chief carpenter with administrative chores and performing basic carpenter assignments. <br>" +
            "<br> There's a daily 15% chance to increase a worker's <strong>STRENGTH</strong>" +
            " by one point up to a maximum of 60. There's also a 5% risk for a worker to receive a -10 Health injury.  ",
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial >= 60 && s.tutorial <= 110) {
    el('div', { id: 'wrapper2' }, () => {
      el('h3', {}, () => {
        el('strong', {}, () => {
          el('center', {}, () => {
            text(' - ');
            if (s.tutorial === 60) {
              text('ADVOCATE');
            }
            text(' ');
            if (s.tutorial === 61) {
              text('BLOODTHIRSTY');
            }
            text(' ');
            if (s.tutorial === 62) {
              text('BRAWLER');
            }
            text(' ');
            if (s.tutorial === 63) {
              text('DADDY ISSUES');
            }
            text(' ');
            if (s.tutorial === 64) {
              text('DELICATE');
            }
            text(' ');
            if (s.tutorial === 65) {
              text('DOMINANT');
            }
            text(' ');
            if (s.tutorial === 66) {
              text('EXTROVERTED');
            }
            text(' ');
            if (s.tutorial === 67) {
              text('FEMINIST');
            }
            text(' ');
            if (s.tutorial === 68) {
              text('FRAGILE');
            }
            text(' ');
            if (s.tutorial === 69) {
              text('FRIGID');
            }
            text(' ');
            if (s.tutorial === 70) {
              text('JADED');
            }
            text(' ');
            if (s.tutorial === 71) {
              text('MALEVOLENT');
            }
            text(' ');
            if (s.tutorial === 72) {
              text('MATERIALISTIC');
            }
            text(' ');
            if (s.tutorial === 73) {
              text('NERD');
            }
            text(' ');
            if (s.tutorial === 74) {
              text('NYMPHOMANIAC');
            }
            text(' ');
            if (s.tutorial === 75) {
              text('ORAL FIXATION');
            }
            text(' ');
            if (s.tutorial === 76) {
              text('PACIFIST');
            }
            text(' ');
            if (s.tutorial === 77) {
              text('PERFECTIONIST');
            }
            text(' ');
            if (s.tutorial === 78) {
              text('PERVERTED');
            }
            text(' ');
            if (s.tutorial === 79) {
              text('PURE');
            }
            text(' ');
            if (s.tutorial === 80) {
              if (t.npc.traitshame >= 75) {
                text('SHAMEFAST');
              } else if (t.npc.traitshame <= 24) {
                text('EXHIBITIONIST');
              }
            }
            text(' ');
            if (s.tutorial === 81) {
              text('SHY');
            }
            text(' ');
            if (s.tutorial === 82) {
              text('SIZE QUEEN');
            }
            text(' ');
            if (s.tutorial === 83) {
              text('SUBMISSIVE');
            }
            text(' ');
            if (s.tutorial === 84) {
              text('STARLET');
            }
            text(' ');
            if (s.tutorial === 85) {
              text('STEEL MAIDEN');
            }
            text(' ');
            if (s.tutorial === 86) {
              text('SWEET TOOTH');
            }
            text(' ');
            if (s.tutorial === 87) {
              text('TECHIE');
            }
            text(' ');
            if (s.tutorial === 88) {
              text('TOUGH');
            }
            text(' ');
            if (s.tutorial === 89) {
              text('VANILLA');
            }
            text(' ');
            if (s.tutorial === 90) {
              text('WARRIOR');
            }
            text(' ');
            if (s.tutorial === 91) {
              text('WILD-BORN');
            }
            text(' ');
            if (s.tutorial === 92) {
              text('WORKAHOLIC');
            }
            text(' ');
            if (s.tutorial === 93) {
              text('NORMAL');
            }
            text(' ');
            if (s.tutorial === 94) {
              text('STORMCHILD');
            }
            text(' ');
            if (s.tutorial === 95) {
              text('DEPRESSED');
            }
            text(' ');
            if (s.tutorial === 96) {
              text('GREEN THUMB');
            }
            text(' ');
            if (s.tutorial === 97) {
              text('SCAVENGER');
            }
            text(' ');
            if (s.tutorial === 98) {
              text('AMMO PACK');
            }
            text(' ');
            if (s.tutorial === 99) {
              text('CRACKSHOT');
            }
            text(' ');
            if (s.tutorial === 100) {
              text('ATTENTION WHORE');
            }
            text(' ');
            if (s.tutorial === 101) {
              text('MENTALLY CHALLENGED');
            }
            text(' ');
            if (s.tutorial === 102) {
              text('JAEGER');
            }
            text(' ');
            if (s.tutorial === 103) {
              text('SHADOWBORN');
            }
            text(' ');
            if (s.tutorial === 104) {
              text('STRUVER OVERCHARGE');
            }
            text(' ');
            if (s.tutorial === 105) {
              text('HAIBOKU');
            }
            text(' ');
            if (s.tutorial === 106) {
              if (t.npc.reserved2 === 1) {
                text('DENAAR');
              }
              text(' ADDICTION');
            }
            text(' ');
            if (s.tutorial === 107) {
              text('QUELLED ');
            }
            text(' ');
            if (s.tutorial === 108) {
              text('MANAGER ');
            }
            text(' - ');
          });
        });
      });
      html('<hr>');
      if (s.tutorial === 60) {
        show(t.girlname, '_girlname');
        text(' will try to influence other NPCs into ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' current mind state. If ');
        if (t.sex === 0) {
          text("she's");
        } else {
          text("he's");
        }
        text(' a feisty, Willpower-strong ');
        if (t.sex === 0) {
          text('girl');
        } else {
          text('guy');
        }
        text(', expect others to eventually follow suit. A docile, broken slave on the other hand, will affect ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          " friends' Willpower negatively and slowly grind insubordinate slave NPCs into submission, if given enough time. <br>" +
            '<br> This effect (5-60% chance based on ',
        );
        show(s.girlname, '$girlname');
        text("'s Intelligence and Discipline) is only active if ");
        if (t.sex === 0) {
          text("she's");
        } else {
          text("he's");
        }
        html(' conscious and not trapped in Bondage or jailed. <br><br> This trait becomes inactive if ');
        show(t.npc.girlnames, '_npc.girlnames');
        html(' WILLPOWER is between 10 and 39. <br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        el('em', {}, () => {
          text('  ');
          if (t.npc.girlid === 54 && t.npc.traitrel === 5) {
            text(' ');
            if (t.npc.willpower >= 40) {
              text(' While brother ');
              show(s.pcFirstName, '$pcFirstName');
              text(
                ' is a worthy guide, I believe it is the Lord who ultimately decides which path we should walk in the shadowy darkness of Raana. For that, he requires from us a will strong as iron.  ',
              );
            } else if (t.willpower <= 9) {
              text(' I throw myself humbly at brother ');
              show(s.pcFirstName, '$pcFirstName');
              text(
                "'s feet. He owns my flesh, my mind and will ultimately guide my spirit towards the divine. I urge everyone else to do the same. Cast yourselves at his feet, for through him speaks the Lord. ",
              );
            } else {
              text(' Anyone is free to follow Brother ');
              show(s.pcFirstName, '$pcFirstName');
              text("'s words. I have no saying in the matter. ");
            }
            text(' ');
          } else {
            text(' ');
            if (t.willpower >= 40) {
              text(
                "Come on! Are you gonna let this prick decide what you should wear? Girl, you're a strong, grown woman. Don't let his shit turn you into a yes-saying slut!",
              );
            } else if (t.willpower <= 9) {
              text('Master ');
              show(s.pcLastName, '$pcLastName');
              text(
                " knows what's best. We're all better off if we just do as he says. Think about it? It could be much worse. We could be lizard food, or raider slaves… No. Serve. Obey. That's our motto.",
              );
            } else {
              text('I think everyone should decide for themselves how they want to serve Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. I have no opinion about anything, really.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.tutorial === 61) {
        text(' This trait doesn’t imply ');
        show(t.girlname, '_girlname');
        text(' is inherently a bad and cruel person, it just means ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' cannot get enough of adrenaline-soaked encounters and that ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' thrives in every combat situation – especially if ');
        if (t.sex === 0) {
          text("she's");
        } else {
          text("he's");
        }
        html(' in the winning team. <br><br>');
        if (t.sex === 0) {
          text("The girl's");
        } else {
          text("The guy's");
        }
        html(" <strong>Happiness</strong> is raised every time you're victorious in combat. <br><br>");
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.lossroll === 1) {
            text("I've always chased that thrill my entire life.");
          }
          text(' ');
          if (s.lossroll === 2) {
            text('The sound of a rifle going off, and the cry of a raider going down. Wow…');
          }
          text(' ');
          if (s.lossroll === 3) {
            text("Some people run from danger. Me? I feel more alive when it's staring me in the face.");
          }
          text(' ');
          if (s.lossroll === 4) {
            text(
              "You never forget the rush of winning a fight you should have lost. That's the feeling I keep chasing.",
            );
          }
          text(' ');
          if (s.lossroll === 5) {
            text(
              'The moment before a battle is the best. Your heart pounds, your blood races and anything feels possible.',
            );
          }
          text(' ');
          if (s.lossroll === 6) {
            text('A blazing fire, a roaring automatic rifle… This world has so much to offer.');
          }
          text(' ');
          if (t.npc.melee <= 39 && t.npc.ranged <= 39) {
            text(
              "I know I'm not a well-trained fighter, but the very thought of advancing through a battlefield is… quite arousing.",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.tutorial === 62) {
        text(' ');
        show(t.girlname, '_girlname');
        text(' excels when using melee weapons in combat. ');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' gains a bonus while trying to increase ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          ' Melee skill (+10) and receives a small <strong>damage (+5)</strong>' +
            ' modification with any equipped melee weapon. <br><br>',
        );
        if (t.girlid === 18) {
          text(' ');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Tuwa. You will never get my full respect until you lay down the rifle and start using the sword. No real man "fights" with bullets. Look your enemy in the face when killing him.</em>' +
              ' ',
          );
        } else {
          text(' ');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('"You know what they say. A real warrior carves ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' success with a sword, straight through the flesh of ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' enemies!"');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 63) {
        show(t.girlname, '_girlname');
        html(
          ' wants nothing more than to feel the embrace from an older man who tells her what to do and how to act. <br>' +
            "<br> You'll receive a <strong>bonus (+20)</strong>" +
            " to all CHARISMA rolls if you're 40 years or older. This bonus increases by an additional +10 when you reach 60 years. <br>" +
            "<br> Conversely, you'll receive a noticeable penalty (-20) if you're 24 or younger.  <br><br>",
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            'Younger guys? Nah. Not my cup of tea. Bad hygiene, insecure and too… all over the place. I like a mature man. He can offer me so much more.</em>' +
            '  ',
        );
      }
      text(' ');
      if (s.tutorial === 64) {
        show(t.girlnames, '_girlnames');
        html(
          " vaginal and anal cavities are unusually tight, meaning she'll suffer more wear, pain and Health loss from massive cocks, rough sex and large dildos. <br>" +
            "<br> She'll also be harder to arouse with such devices as long as her <strong>Corruption</strong>" +
            ' remains below 20. <br><br>',
        );
        el('strong', {}, () => {
          text("'");
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        if (t.girlid === 5) {
          html(
            '<em>' +
              '"Miss Devious didn\'t show any mercy, despite my uncommon physical features. In fact, my natural tightness made me an even more popular… attraction for some of our customers…"</em>',
          );
        } else {
          html(
            '"<em>' +
              'This is awkward but… I really never matured "down there", if you know what I mean? It\'s really painful sometimes.</em>' +
              '"',
          );
        }
        html('<br><br><br>');
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.traitdelicate), min: '50', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 65) {
        text("It's just a fluke of bad luck that separates you and ");
        show(t.girlname, '_girlname');
        text(' from the role of household Master. Because this ');
        if (t.sex === 0) {
          text('girl is a genuine dominatrix that is much harder to break than normal girls');
        } else {
          text(
            "guy wants to be in charge and doesn't hide the fact that he thinks he's a better man for the job than his employer",
          );
        }
        text('. You receive a large penalty (-20) while using dominant or commanding actions, as long as ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>Corruption</strong> is below 40. <br><br>');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(
          ' constant "bossing around" might also negatively affect other NPCs\' Willpower and Happiness. <br>' + '<br>',
        );
        if (t.sex === 0) {
          html(
            ' On a side note – all <strong>Cunnilingus attempts</strong>' +
              ' receive a large bonus (+25), if her Affection toward you is Neutral or higher. ',
          );
        }
        html('<br><br><br>');
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.traitdom), min: '51', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 66) {
        show(t.girlname, '_girlname');
        text(' is a social creature and needs more attention than others. Leaving ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' alone for too many days has a small chance of lowering ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>Happiness.</strong> ');
        if (t.sex === 0) {
          text("She'll");
        } else {
          text("He'll");
        }
        html(
          ' also turn more and more depressed if there are no other NPCs in your household. <br><br>' + ' In return, ',
        );
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        html(
          ' responds much better to socializing events, such as dinners and movie nights.  <br><br>' +
            ' Assigning this NPC to performance jobs will increase your income from that location. <br><br>' +
            " There's also has a small daily chance (5%) that ",
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' Willpower increases if there are other NPCs in your household, ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' Corruption is below 30 and ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' Willpower is above 10.  ');
      }
      text(' ');
      if (s.tutorial === 67) {
        show(t.girlname, '_girlname');
        html(
          ' is all into <em>individual power</em>' +
            ' and will actively increase your Household Emancipation (20% chance per day) if her Corruption is below 40 and her WILLPOWER is 25+. <br>' +
            '<br>' +
            " You'll also suffer a massive penalty (-30) while using dominant acts or degrading sex, as long as the Feminist's Corruption is below 40. <br>" +
            '<br>' +
            " A corrupted Feminist (Corruption 50+) will have a 20% chance of raising your Household's Corruption if her WILLPOWER is 25+. <br>" +
            '<br>' +
            ' A Feminist with WILLPOWER 15+ and a Corruption below 30 also decreases her Submissive Trait Value by one point per day. <br>' +
            '<br> A Feminist that is not Loving+ will also decrease her <strong>Affection (-2/day)</strong>' +
            ' toward you down to Neutral.  <br><br><br>',
        );
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.traitfem), min: '1', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 68) {
        show(t.girlnames, '_girlnames');
        html(
          ' features are very petite and she resembles an adolescent girl more than a grown woman. <br><br>' +
            " The girl's Max Health is set at 25. Keep her away from combat if possible. <br><br>",
        );
        el('div', { class: 'future' }, () => {
          el('center', {}, () => {
            html('<strong>Current Toughness value:</strong> ');
            show(t.traittough, '_traittough');
            text('/100 ');
          });
        });
      }
      text(' ');
      if (s.tutorial === 69) {
        show(t.girlname, '_girlname');
        text(' is not into cuddling and physical contact. Getting sensual with anyone ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        html(
          ' doesn’t trust <strong>(Affection below Amiable)</strong>' +
            ' imposes a severe penalty (-25) to all seduction attempts. <br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('"');
          if (t.sex === 0) {
            if (t.npc.girlid === 54 && t.npc.traitrel === 5) {
              text(
                "I am confident in your presence but I don't believe it's the Lord's will that we should cling to each other like Arvannian cattle. ",
              );
            } else {
              text('Please. Sir. We hardly know each other. Get… Get that hand off my butt. Okay?');
            }
          } else {
            text("I enjoy watching girls. I don’t like when they're all over me. It's invasive.");
          }
          text('"');
        });
        html('<br><br>');
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.traitfrigid), min: '50', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 70) {
        show(t.girlname, '_girlname');
        text(' has been through a rough patch in ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          ' life, or is just generally cold and cocooned in a shell of emotionless shadows. <br><br>' +
            ' This NPC is harder to get <strong>Happy</strong>, naturally drops ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>Happiness</strong> quicker than other people and has an air of melancholy around ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html('. <br><br> The upside is that ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(
          ' doesn’t suffer the same steep Happiness drops compared to other NPCs when getting harassed, scolded or hurt, and that ',
        );
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' is more mentally prepared to suffer through hardships. ');
        if (t.sex === 0) {
          text("She'll");
        } else {
          text("He'll");
        }
        html(' also recover from Fear and Anger quicker than other NPCs.  <br><br><br>');
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.traitjaded), min: '50', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 71) {
        show(t.girlname, '_girlname');
        html(
          ' is deeply self-absorbed and takes pleasure in the misfortune of others, exhibiting traits that could be described as psychopathic. <br>' +
            '<br> Starts with higher <strong>Corruption</strong> and has a 15% daily chance of raising ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' Corruption by one point if ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          ' Happiness is 40 or higher.  <br><br><strong>EFFECTS</strong><br>' +
            ' • A 15% daily chance to decrease Kindness (down to a minimum of 29).<br>' +
            ' • Combat damage modifier (+5).<br>' +
            ' • Can increase Household Depravity if WILLPOWER is 20+ (15% chance, +1/day).<br>' +
            ' • Can decrease Household Purity if WILLPOWER is 20+ (15% chance, +1/day).<br>',
        );
        if (t.npc.traitperv >= 51 && t.npc.willpower >= 15) {
          html('<br><br><strong>Perverted Trait combination effect:</strong> ');
          show(t.girlname, '_girlname');
          text(
            ' is a real menace that enjoys to mentally and physically abuse other people in your household. This effect adds 1 Household Depravity and removes 1 Household Contentment point per day. It immediately becomes inactive if ',
          );
          show(t.girlname, '_girlname');
          text(' is either jailed, bonded or if ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' WILLPOWER drops below 15.   ');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 72) {
        text('This NPC absolutely loves luxury and affluence. Bringing ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' perfumes, gifts, snacks and expensive dinner dates at The Golden Dragon will boost ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          " Happiness and Affection more than if you'd do the same to a normal NPC. <br><br><strong>" +
            'OTHER EFFECTS</strong><br><div class="padd10left"> <strong>-</strong> <strong>' +
            'Wearing embryl necklaces:</strong> +1 Happiness/day (cap: 70).<br> <strong>-</strong> <strong>' +
            'Wearing gold and embryl necklaces:</strong> +1 Affection/day (cap: Amiable).<br> <strong>-</strong>' +
            ' Receives additional Affection and Happiness bonuses if household Luxury setting is Extravagant+.<br>' +
            ' <strong>-</strong> <strong>Household Disrepair 80+:</strong> -1 Happiness/day (minimum: 14).<br>' +
            ' <strong>-</strong> <strong>Sleeping in dorms:</strong> -1 Happiness/day (minimum: 30).<br> <strong>' +
            '-</strong> May demand higher salaries. </div><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          '<em>' +
            ' What normal person doesn’t want to live like a noble? A little luxury is just good for the soul. You only live once, right?</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.tutorial === 73) {
        show(t.girlname, '_girlname');
        text(
          ' loves delving deep into books, learning unnecessary information and staying obsessively focused on obscure subjects. ',
        );
        if (t.sex === 0) {
          text("She'll");
        } else {
          text("He'll");
        }
        text(' be easier to homeschool (Academics, Science) and has a chance to increase ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          ' Happiness when staying at the Academy. <br><br>' +
            ' Starts with a -8 Charisma modification but also a +5 Intelligence, Academics and Science boost. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          '<em>' +
            ' Did you know that Nikola Tesla only slept 3 hours per day? He was a true sleep hacker. Talk about making time efficient.</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.tutorial === 74) {
        text(' ');
        if (t.sex === 0) {
          text(' ');
          show(t.girlnames, '_girlnames');
          html(
            " pussy is almost constantly dripping from arousal. She's much easier to persuade into having sex and responds with an extra Happiness boost if you bring her to an orgasm. Note that this bonus doesn’t affect Bondage or rough sex unless she's Corrupted. <br>" +
              '<br> Might suffer a Happiness drop if not fucked daily, however. <br><br>',
          );
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          html(
            ' <em>' +
              "I… I can't think about anything else. I… I just want to be fucked, licked and filled with manjuice all day… It's almost like a disease. </em>" +
              ' ',
          );
        } else {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' cannot think about anything else than fucking girls. Assigning a Floor Crawler is paramount for his general well-being. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 75) {
        text('There are an unusual amount of nerve connections between ');
        show(t.girlnames, '_girlnames');
        html(
          " mouth and brain, causing her to respond much better to treats, food and kissing. She's also more prone to appreciating oral sex and taking cum loads. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            'Sir… I know you want a massage, but I would appreciate if I just could give you a blowjob instead? I can do it tonight, until you fall asleep. It doesn’t matter if it takes several hours.</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.tutorial === 76) {
        text('Bringing ');
        show(t.girlname, '_girlname');
        text(' to a combat encounter means ');
        if (t.sex === 0) {
          text("she'll");
        } else {
          text("he'll");
        }
        text(" most likely lose Happiness (-5/fight) even if you're on the winning side. ");
        if (t.sex === 0) {
          text("She's");
        } else {
          text("He's");
        }
        html(
          ' also harder (-20) to train in combat skills. <br><br>' +
            ' This NPC starts with a +20 Kindness modification and has a 15% daily chance of increasing his or her Kindness up to a maximum of 80. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
        });
        html(
          '<em>' +
            ' Violence is ALWAYS wrong. It only leads to death and more killing. A vicious cycle. We are intelligent beings capable of breaking that cycle. Why don’t start right now?</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.tutorial === 77) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          ' does everything with extreme devotion and will not settle with half-measures.  <br><br>' +
            ' • Is more difficult to homeschool <strong>(-20 focus)</strong> but gains a <strong>' +
            'higher skill yield</strong> in return.<br> • Has a <strong>7% daily chance</strong>' +
            ' of raising a random skill.<br> • Assigning this NPC as a ',
        );
        if (t.sex === 0) {
          text('maid');
        } else {
          text('footman');
        }
        html(
          ' provides your household with an additional <strong>+2 Influence/day</strong>.<br>' +
            ' • Perfectionists start with a +10 boost to their Discipline. <br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          '<em>' +
            "A perfect home, a perfect body and a perfect routine put your soul to rest. I can't see what's more valuable than that.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.tutorial === 78) {
        text(' ');
        if (t.sex === 0) {
          text(' Sex is everything ');
          show(t.girlname, '_girlname');
          html(
            " thinks about. She's very easy to seduce, especially with invasive maneuvers, and is more responsive to kinky sex, bondage and lewd comments or suggestions. <br>" +
              '<br>' +
              ' You better fuck her often, however, as going around with too much Arousal might lower her Happiness. Also remember that she might act like a vanilla girl if her Affection toward you is too low. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          html(
            ' <em>' +
              "You know, when you tell me stuff like this… Asking me to do a better job as a maid? It's just better to push me up against the wall, tear my clothes off, and fuck me senseless. That's what I need in order to learn better.</em>" +
              ' ',
          );
        } else {
          text(' ');
          show(s.girlnames, '$girlnames');
          text(
            " entire life consists of either fucking girls or fantasizing about fucking them. Having an assigned floor crawler is vital to this NPC's well-being.  ",
          );
        }
        text(' ');
        if (t.npc.traitpure <= 24 && t.npc.willpower >= 15) {
          html('<br><br><strong>Malevolent Trait combination effect:</strong> ');
          show(t.girlname, '_girlname');
          text(
            ' is a real menace that enjoys to mentally and physically abuse other people in your household. This effect adds 1 Household Depravity and removes 1 Household Contentment point per day. It immediately becomes inactive if ',
          );
          show(t.girlname, '_girlname');
          text(' is either jailed, bonded or if ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' WILLPOWER drops below 15.   ');
        }
        html('<br><br><br>');
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.traitperv), min: '51', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 79) {
        text(' ');
        if (t.sex === 0) {
          text(' ');
          show(t.girlname, '_girlname');
          html(
            " looks and acts like a princess from a fairytale. There's something unspoiled in her face, and it feels like the act of corrupting her pure soul could weaken the very fabric of Heaven. <br>" +
              '<br>',
          );
          show(t.girlname, '_girlname');
          html(
            ' needs a much harder focus if a partner or houselord wants to <strong>Corrupt her</strong>' +
              '. She automatically loses 1-2 points of Corruption each day (30% chance, down to a minimum of 10). The girl also spreads her purity to other slaves in your household as long as her <strong>' +
              'Happiness</strong>' +
              " is above 40 and she isn't imprisoned or busy in the training room. She also starts the game with a boosted <strong>" +
              'Kindness</strong> value.  <br><br>',
          );
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          html(
            ' <em>' +
              "Do not weep, dear sister. In the end, everything will be okay. That's how the universe works. A balance that relies on love and respect. Learn to live in the present. It is the only moment that exists right now.</em>" +
              ' ',
          );
        } else {
          text(' ');
          show(t.girlname, '_girlname');
          html(
            ' is a pious guy with a strong opinion about everything that isn’t decent or wholesome. <br><br>' +
              ' Corrupting him will be much more difficult than with a non-Pure NPC. <br><br>',
          );
          if (t.npc.girlid === 31) {
            text(' ');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Mommy said that being nice to people and not think dirty thoughts about dancers is best for little Kylie.</em>' +
                ' ',
            );
          } else {
            text(' ');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            html(
              ' <em>' +
                "Ehm. No, that's just disgusting. What about… just being friendly and not asking your slave such vile questions?</em>" +
                ' ',
            );
          }
          text(' ');
        }
        html('<br><br><br>');
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.traitpure), min: '50', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 80) {
        text(' ');
        if (t.npc.traitshame >= 75) {
          text(' ');
          show(t.girlname, '_girlname');
          html(
            ' is prude and dislikes to show herself naked or dressed in vulgar clothes. Forcing or asking her to take her clothes off or walk around in bikinis/harnesses will result in a larger <strong>' +
              'Happiness</strong> and <strong>WILLPOWER</strong>' +
              ' loss compared to normal girls. Asking her to strip naked or put on a bondage harness will also be much more difficult.  <br>' +
              '<br> This trait will remain dormant without any active effects if ',
          );
          show(t.girlnames, '_girlnames');
          html(' Corruption reaches 40 or higher. <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Please, don’t force me to do that. I beg you! I value my sexual integrity and I hope you can respect that too.</em>' +
              ' ',
          );
        } else {
          text('  ');
          show(t.girlname, '_girlname');
          text(' stands in stark contrast to individuals who are shamefast or modest by nature. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          html(
            ' displays little concern for social expectations regarding clothing and personal exposure, often feeling perfectly comfortable walking around in minimal attire or without clothing altogether. <br>' +
              '<br><strong>EFFECTS</strong><br> • No Affection or Happiness penalties when stripping ',
          );
          show(t.girlname, '_girlname');
          html(' naked if Corruption is 20+.<br>');
          if (t.npc.sex === 0) {
            html('• Will wear harnesses without objections.<br>');
          }
          html(
            ' • Receives daily <strong>Happiness (+1)</strong> and <strong>Arousal (+2)</strong>' +
              ' boosts when nude or dressed in either underwear, bikinis or harnesses.  <br> • May receive <strong>' +
              'Happiness</strong>, <strong>Affection</strong> and <strong>Arousal</strong> boosts when you ask ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          html(
            ' to "Take a walk in the city" (Events) nude or dressed in either underwear, bikinis or harnesses.<br>' +
              ' • A 15% daily chance to increase <strong>Corruption (+1)</strong> (cap: 40).<br>',
          );
          if (t.npc.sex === 0) {
            text(
              '• Increased Arousal gains when publicly fucked (Invite Followers) in the bondage room (requires Corruption 60+).',
            );
          }
          html('<br><br> This trait is decreased (-1/day) if ');
          show(t.girlnames, '_girlnames');
          text(' Happiness drops to 9 or less while ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' Corruption is also below l5. <br><br> This trait can be increased through various events if ');
          show(t.girlnames, '_girlnames');
          text(' Corruption and Happiness are 75+ while ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          html(
            ' also naked:<br><div class="tex7px"><br></div>' +
              ' • When publicly fucked in the bondage room (Invite Followers).  <br>' +
              ' • When taking nude walks in the city. <br><br>',
          );
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (t.sex === 0) {
              text(
                'Nothing turns me on more when other people see me and "fuck me" with their eyes. (Smiles) If you know what I mean.',
              );
            } else {
              text(
                "Having my huge manhood hangin' in the free air for everyone to see… It's so fucking hot. And I know the ladies appreciate it too.",
              );
            }
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 81) {
        text('While ');
        show(t.girlname, '_girlname');
        text(' can still give you an interesting story during dinner dates or respond to affectionate approaches, ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        html(' dislikes larger crowds and feels more at ease in a household with few people. <br><br>');
        show(t.girlname, '_girlname');
        text(
          ' has a small chance (25%) to lose Happiness once per day if you have 20 or more NPCs in your household (including ',
        );
        show(t.girlname, '_girlname');
        html(
          '). This effect becomes inactive if you have accumulated 75+ Household Purity or if The Grove is still standing in your yard.  <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          if (t.sex === 0) {
            text(
              "I'm perfectly fine here, underneath the oak, reading a book on my own. I probably won't bring anything interesting to that party you're planning anyway.",
            );
          } else {
            text("Nah, Sir. I'll stay here. I like it better alone. Go have your party.");
          }
        });
        text(' ');
      }
      text(' ');
      if (s.tutorial === 82) {
        show(t.girlname, '_girlname');
        html(
          " prefers larger manhoods while indulging in sexual activities. It doesn’t mean that she's overly-perverted, it's just that she finds normal dicks uninteresting. <br>" +
            '<br> Fucking ',
        );
        show(t.girlname, '_girlname');
        html(
          ' with a massive cock size provides a noticeable Happiness boost and Arousal bonus, while a normal cock does the opposite (-20 chance). <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "I don’t know why; I just like the feeling of getting expanded by something… big down there. You know, that feeling when something is both so good and so painful. That thin border between those two states. It's Heaven for me. </em>" +
            '  ',
        );
      }
      text(' ');
      if (s.tutorial === 83) {
        show(t.girlname, '_girlname');
        html(
          " prefers getting dominated and told what to do by a stronger man or woman. She's easily subdued and <strong>" +
            'loses WILLPOWER</strong> faster than normal NPCs. <br><br>' +
            " Having a WILLPOWER above 9 also imposes a small penalty to all homeschooling classes (Focus: -15). There's however a small chance bonus if you let her go through the class naked. <br>" +
            '<br> A submissive NPC also increases her <strong>Corruption</strong> faster than other girls. <br>' +
            '<br>' +
            ' An active Submissive trait also depletes the Feminist Trait Value (-1/day) if WILLPOWER is below 40. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            'Yes, Master. Right away. Do you want me completely natural or should I insert my personal butt plug as well?</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.tutorial === 84) {
        show(t.girlname, '_girlname');
        html(
          " loves to be at the center of attention. She's very much into acting, performing and dancing, and assigning her to performance jobs will raise her <strong>" +
            "Happiness</strong> by one point per day. There's also a <strong>15% chance</strong>" +
            ' that an assigned performer increases her Affection (+1/day) toward you as well. <br><br>' +
            ' A Starlet starts with a +10 Dancing and +10 Performance bonus. <br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          if (s.girlid === 41) {
            text(
              "I'm a natural. Furry saw it, you saw it. Soon – the world will see it too. Just give me a chance, Master.",
            );
          } else {
            text(
              "One day, I'll be the new Leslie Winnipeg. Even if I don’t prefer her music that much. It's too hollow. I think Ikaanos needs something with more… soul. And I just know I can provide this city with a new wave of stardust.",
            );
          }
        });
        text(' ');
      }
      text(' ');
      if (s.tutorial === 85) {
        show(t.girlname, '_girlname');
        html(
          ' is as tough as a raider veteran and can take a lot of damage before getting knocked out. <br><br>' +
            " The girl's Max Health is set at 100. <br><br>",
        );
        el('div', { class: 'future' }, () => {
          el('center', {}, () => {
            html('<strong>Current Toughness value:</strong> ');
            show(t.traittough, '_traittough');
            text('/100 ');
          });
        });
      }
      text(' ');
      if (s.tutorial === 86) {
        show(t.girlname, '_girlname');
        text(" loves sweets. It's like an addiction that a Master/Partner can take advantage of to make ");
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(
          ' happier and more affectionate toward him. <br><br>' +
            " Giving sweets, buying snacks at the movies and ordering in dessert at restaurants will boost this NPC's <strong>" +
            'Happiness and Affection</strong> toward you. Some actions also have a <strong>chance (15%)</strong>' +
            ' to decrease ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>Anger</strong>. ');
        if (t.sex === 0) {
          html(
            '<br><br>' +
              ' You better keep track of weight, however, as the overly-excessive snacking makes it easier for her to increase her belly fat. ',
          );
        }
        html('<br><br><br>');
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.traitsweet), min: '75', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 87) {
        text(' ');
        show(t.girlname, '_girlname');
        text(' is like an all-knowing android from a classic sci-fi TV-series. Well, almost anyway; ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        html(
          ' loves all sorts of gadgets, computers and technology. <br><br>' +
            ' Having a computer in your household gives ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(' a <strong>small chance (15%)</strong> to increase ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' Happiness by one point per day. Their presence also boosts ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          ' <strong>Academic and Science</strong> gains from homeschooling classes. <br><br>' +
            ' All upgrades to your Tech Module instantly give ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(
          ' a <strong>Happiness (+3)</strong> and <strong>Affection (+1)</strong> boost.  <br><br>' +
            ' A techie also provides bonuses to all <strong>door hacking attempts</strong>' +
            ' (if assigned as Follower) and a larger chance to find DuraSteel while <strong>' +
            'scrapping merchandise</strong>, as long as ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' Affection is Neutral or higher. <br><br> A techie always starts the game with a +20 boost to ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          ' Science skill.  <br><br><strong>Scrap Merchandise:</strong>' +
            ' Techies with Affection Neutral+ also provide a % chance bonus to extract Gold and Durasteel from scrapping Merchandise (gold cap: 35%, durasteel cap: 15%). They need to be in your household (not busy or at work), un-bound (training room/jail) and have Health 1+ for this effect to be active.  <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "Lotus flash drive? Do you know they lack all forms of security? What if Skyguard Special-Ops finds out I've been hammering the firewall that keeps the stock algorithms? We need to set up an X-VPN and encrypt a DRYAD A.S.A.P! Okay, a DRYAD costs 8k but trust me, it's worth it.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.tutorial === 88) {
        show(t.girlname, '_girlname');
        html(
          " is tougher than a lot of other female slaves and can almost take as much damage as a grown man in combat. The girl's Max Health is set at 75. <br>" +
            '<br>',
        );
        el('div', { class: 'future' }, () => {
          el('center', {}, () => {
            html('<strong>Current Toughness value:</strong> ');
            show(t.traittough, '_traittough');
            text('/100 ');
          });
        });
      }
      text(' ');
      if (s.tutorial === 89) {
        text(' ');
        show(t.girlname, '_girlname');
        html(' is a prude and very <em>normal</em> ');
        if (t.sex === 0) {
          text('girl');
        } else {
          text('guy');
        }
        html(' that doesn’t like to indulge in anything that is considered lewd, perverted or unnatural.  <br><br>');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        html(
          ' doesn’t respond well to bondage, whipping, BDSM attire and kinky commands or suggestions. All persuasion attempts or actions that are considered perverted suffer a <strong>' +
            'large penalty (-15 to -25)</strong>.  <br><br>' +
            ' This trait also decreases Corruption by one point per day (min: 9). <br><br><strong>' +
            'How to decrease Vanilla Trait:</strong>',
        );
        el('ul', {}, () => {
          el('li', {}, () => {
            text('Raising ');
            show(t.girlnames, '_girlnames');
            text(' Corruption to 60+. -1 point per day (75% chance).');
          });
          html('<li>Orgasms during bondage or (Hard) sex. -1 point (20% chance).</li>');
          el('li', {}, () => {
            text('Having the ');
            hovertip('Complete The Velvet Room quest.', () => {
              html('<div class="red"><strong>Touch of Adonis</strong></div>');
            });
            text(' trait. -1 per orgasm during normal anal/vaginal sex (100% chance).');
          });
          el('li', {}, () => {
            text('Assign ');
            show(t.girlname, '_girlname');
            text(
              " to a trainer with the Nymphomaniac or Perverted trait. One point per day (chance vary based on trainer's skills/Discipline).",
            );
          });
        });
        html('<br><br>');
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.traitvanilla), min: '0', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 90) {
        show(t.girlname, '_girlname');
        text(' was born to wage war and thrives on the battlefield. ');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(
          ' chances to <strong>increase Melee and Ranged skills</strong>' +
            ' during homeschooling classes are much higher than for normal NPCs and ',
        );
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        html(' receives a <strong>+3 damage bonus</strong> to all weapons while in combat. <br><br>');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' stout belief in ');
        if (t.sex === 0) {
          text('herself');
        } else {
          text('himself');
        }
        text('  has mustered a great confidence, however, and ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        html(' has a larger <strong>chance (15% daily)</strong> to naturally increase ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' <strong>WILLPOWER</strong>. <br><br><br>');
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.traitwarrior), min: '50', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 91) {
        show(t.girlname, '_girlname');
        text(' feels at home in the outskirts and receives a Happiness bonus if you allow ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' to participate in hunting trips. ');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' also adds a chance boost to all fishing and hunting rolls, regardless of ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' Survival skill. <br><br> This NPC starts the game with a +25 Survival skill bonus. <br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "Are we heading out again? The winds are good around Imogen's Peak today. We should hunt there. The deer will not pick up our scent if we go in from the west through Tullamore gorge.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.tutorial === 92) {
        text(' ');
        if (t.sex === 0) {
          text(' ');
          show(t.girlname, '_girlname');
          text(' loves to work. ');
          if (t.sex === 0) {
            text("She's");
          } else {
            text("He's");
          }
          text(
            ' always making a good impression if assigned to any vendor in Ikaanos – giving you a daily +2 Influence gain. Assigning ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' as Head Maid provides a +4 daily Influence boost, as ');
          if (t.sex === 0) {
            text("she'll");
          } else {
            text("he'll");
          }
          html(
            ' make your household spotless and a fine example of what diligence should look like. <br><br>' +
              " Workaholics start with a +15 Discipline boost and have a 15% daily chance of raising Discipline (to a maximum of 100) if their Happiness is 20+, Affection toward you is Neutral or higher and if they're not too angry.  <br>" +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          html(
            ' <em>' +
              "The other ones are so lazy. I'm up before 5 a.m. washing clothes, scrubbing the floor and bringing in flowers. 8 a.m. I'm all busy cleaning up the kitchen after they've had their 30-minute breakfast. It's… Unacceptable, Sir!</em>" +
              ' ',
          );
        } else {
          text('  ');
          show(t.girlname, '_girlname');
          html(
            ' has always been "married to the job" and will make a good impression if assigned to any vendor in Ikaanos, which provides you with a daily +2 Influence gain.  <br>' +
              '<br>' +
              ' Workaholics start with a +15 Discipline boost and has a 15% daily chance of raising Discipline (to a maximum of 100) if ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' Happiness is Low or higher, ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' Affection toward you is Neutral or higher and ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          html(' not too angry.  <br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (s.npc.av30.state >= 1) {
              text(
                "Hey, Bud, you stupid klutz, I told you to do it properly! You can't just hang a pre-Severance piece of art like that.",
              );
            } else {
              text(
                'My father told me to "do everything twice". That way, it\'s always done properly. I live by it like Moon monks live by the holy Celestial Scripture. ',
              );
            }
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 93) {
        show(t.girlnames, '_girlnames');
        text(' bodily features are just like any normal Ikaanian girl');
        if (t.girlid === 4) {
          text("- even if she's technically a Davidian");
        }
        html(
          '. She suffers no special penalties or other drawbacks. That could change, however, if you expose her to grinding exercises or if she regularly becomes incapacitated during combat encounters.  <br>' +
            "<br> The girl's Max Health is set at 50.  <br><br>",
        );
        el('div', { class: 'future' }, () => {
          el('center', {}, () => {
            html('<strong>Current Toughness value:</strong> ');
            show(t.traittough, '_traittough');
            text('/100 ');
          });
        });
      }
      text(' ');
      if (s.tutorial === 94) {
        html(
          ' This girl was born during a unique magnetic storm that somehow affected her on a subatomic level. <br>' +
            '<ul> <li>' +
            'Suffers from mental turbulence that has a small daily chance (15%) of raising WILLPOWER and lowering Affection toward you.</li>' +
            ' <li>Naturally mitigates four points of damage in all combat situations.</li> <li>' +
            'Receives a +15% bonus to all homeschooling rolls.</li> <li>' +
            'Bringing this NPC to an orgasm during non-bondage vaginal sex has a small chance of increasing her INTELLIGENCE by one point, up to a maximum of 120.</li>' +
            ' </ul>',
        );
      }
      text(' ');
      if (s.tutorial === 95) {
        text(' ');
        show(t.girlname, '_girlname');
        text(' is afflicted by severe mental anxiety, causing ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' Happiness and high levels of Affection to drop faster than what ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        html(' normally would. <br>');
        el('ul', {}, () => {
          el('li', {}, () => {
            html('<strong>Cause:</strong> ');
            if (t.girlid === 12) {
              text('Unfinished character quest.');
            }
          });
          html('<li>Suffers a -5 Happiness drop each day, down to a minimum of 25.</li>');
          el('li', {}, () => {
            show(t.girlname, '_girlname');
            text("'s Affection toward you drops by two points per day, down to Loving+.");
          });
        });
      }
      text(' ');
      if (s.tutorial === 96) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          " has a natural talent when it comes to extracting edibles and herbs from your garden. She boosts ration income as long as she's assigned as a gardener. The bonus applies regardless of your garden's level.  <br>" +
            '<ul> <li><strong>Yield:</strong> +2R/day.</li> </ul>',
        );
      }
      text(' ');
      if (s.tutorial === 97) {
        html(
          ' This NPC is a scavvie by heart and will bring in an additional +3 Merchandise if assigned as a Scavenger.  <br>' +
            '<br>',
        );
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(
          ' could also discover expensive items such as energy cells, tendstims and durasteel while out on a scavenger run. ',
        );
        if (t.npc.girlid === 18 || t.npc.girlid === 19) {
          html(
            '<br><br><em><strong>' +
              'Assigning both Loden and Laika as scavengers will boost Merchandise income with up to +6/day and mitigate potential injury losses (-5). The duo might also bring home extra tendstims.</strong>' +
              '</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 98) {
        text(' This NPC has enough wealth or contacts to provide ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' with ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' own ammunition. ');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(" will not deplete the MC's ammo stash during combat encounters. ");
        if (t.npc.girlid !== 30) {
          html('<br><br> This trait becomes dormant if ');
          show(t.girlnames, '_girlnames');
          text(' Salary drops below $100/day. You can activate it again by increasing ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' Salary to $100/day.  ');
        }
        text('\t ');
        if (s.worldstart >= 1 && s.faction.ikaanos.prosp <= 9) {
          html(
            '<br><br>' +
              " This trait is currently inactive due to Ikaanos' level of destitution. Raising Prosperity to 10+ automatically enables the Ammo Pack trait again. ",
          );
          if (t.npc.girlid === 30) {
            html(
              '<br><br>' +
                " Note! Thanks to Bud's contacts, maintaining an Amiable+ level of Affection is enough to keep his Ammo Pack trait active.  ",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 99) {
        text(
          ' This NPC has a 25% chance of scoring a critical hit in ranged combat instead of the usual 5% – either thanks to ',
        );
        if (t.npc.sex === 1) {
          text('his');
        } else {
          text('her');
        }
        text(' skills or "supernatural" luck. ');
      }
      text(' ');
      if (s.tutorial === 100) {
        text(
          ' This NPC requires your constant attention and more or less demands that you devote a noticeable amount of your personal time to hang out with ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(
          ".  <br><br><em><strong>Increase this trait's positive effects by:</strong></em><br><li>" +
            'Taking river walks.</li><li>Going to the diner.</li><li>Visiting the cinema house.</li><li>' +
            'Visiting The Golden  Dragon or The Orient.</li><li>Arranging chill nights, dinners and parties.</li>' +
            '<li>Spending time together (special event).</li>',
        );
        el('li', {}, () => {
          text('Win fights with ');
          show(t.girlname, '_girlname');
          text(' assigned as a Follower.');
        });
        html("<br> If you don't perform any Activities with this NPC for a couple of days, ");
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          ' Affection and Happiness will begin to plummet. Negative effects start when the trait value bar is 100% filled. Positive effects kick in when the bar goes below 15%.  <br>' +
            '<br> Assigning ',
        );
        show(t.girlname, '_girlname');
        text(' as a ');
        if (t.sex === 1) {
          text('Butler');
        } else {
          text('Head Maid');
        }
        html(' will keep the Attention Whore Trait from increasing. <br><br><strong>CURRENT EFFECTS</strong><br>');
        if (t.traitatt <= 93) {
          html(
            '<div class="green"> <li>Happiness: +4/day.</li> <li>Affection: +2/day (maximum "Soulmate").</li>' +
              ' </div>',
          );
        }
        text(' ');
        if (t.traitatt >= 94 && t.traitatt <= 95) {
          html(
            '<div class="green"> <li>Happiness: +2/day.</li> <li>Affection: +1/day (maximum "Soulmate").</li>' +
              ' </div>',
          );
        }
        text(' ');
        if (t.traitatt >= 96 && t.traitatt <= 99) {
          html('<li>None.</li>');
        }
        text(' ');
        if (t.traitatt >= 100) {
          html(
            '<div class="red"> <li>Happiness: -2/day (minimum 25).</li> <li>' +
              'Affection: -2/day (minimum "Uninterested").</li> </div>',
          );
        }
        html('<br><br><br>');
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.traitatt), min: '93', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 101) {
        html(
          ' This NPC receives a -85% chance penalty when trying to increase INTELLIGENCE, Academics, Science, Medicine, Occult and Administration.  <br>' +
            '<br>',
        );
        if (t.npc.sex === 0) {
          text("She's");
        } else {
          text("He's");
        }
        html(' also less prone to <strong>escape (-15)</strong> from your household. ');
      }
      text(' ');
      if (s.tutorial === 102) {
        html(
          ' This NPC adds a +20 bonus to all hunting rolls – either as an assigned hunter or when hunting together with the MC. He or she will also increase pelt and meat yield by roughly 25%. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(' <em>You can always find deer close to Hamoric bushes. They love those red berries. </em> ');
      }
      text(' ');
      if (s.tutorial === 103) {
        text(' This NPC "acts in the shadows" during combat encounters, which provides the same effect as if ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' was wearing a Stealth armor suit; enemies tend to target other followers before ');
        show(t.girlname, '_girlname');
        html('. <br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "Charge ahead, I'll meet you when it's over. And don't worry, you'll notice that I'm here, even if you can't see me. </em>" +
            ' ',
        );
      }
      text(' ');
      if (s.tutorial === 104) {
        html(
          " This NPC's weapon is equipped with a special overcharge upgrade that dishes out an additional 45 damage in combat – but only for the first shot.  <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "This is a Struver-XE coil enhancer that makes the projectile exit the barrel with a speed of 5,500 m/s. So, you better cover your ears if you're standing close. Too bad it takes five minutes for it to charge up again. </em>" +
            ' ',
        );
      }
      text(' ');
      if (s.tutorial === 105) {
        text(
          " Due to this NPC's religious beliefs, he has accepted defeat and will act as your loyal companion until his death.  ",
        );
        if (t.npc.traitrel === 9 && t.npc.sex === 1) {
          html(
            '<br><br> Haiboku followers are only allowed to use ranged weapons and heavy armor (<em>' +
              'kinsei buki</em>) if defending an emissary of the sacred Oracle.  <br><br>' +
              ' While in your household, this NPC can only use Melee weapons in combat',
          );
          if (t.npc.girlid !== 356) {
            text(' and accepts no other armor than Padded');
          }
          text('. ');
          if (t.npc.girlid === 356) {
            html('<br><br>');
            show(t.girlname, '_girlname');
            html(
              ' is a former high Commander of The Red Tide and is therefore exempt from the heavy armor prohibition (<em>' +
                'Tokurei Kyoka</em>) that is otherwise tied to the warriors of The Oracle. ',
            );
          }
          text(' ');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            'Haiboku is a bond stronger than brotherhood. I am the foundation on which your spirit walks, Masutā.</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.tutorial === 106) {
        text(" If you don't provide this NPC with a Salary of at least $25/day, ");
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' has a 10% risk of decreasing ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' INTELLIGENCE, Discipline, STAMINA or WILLPOWER by one point per day. <br><br> In addition to this, ');
        show(t.girlname, '_girlname');
        text(' cannot increase ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' Discipline above 40 as long as the addiction is active. <br><br><br>');
        el('center', {}, () => {
          html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
          el('div', { class: 'padd70right' }, () => {
            el('meter', { class: 'traitmeter left', value: String(t.npc.reserved5), min: '0', max: '100' });
          });
        });
      }
      text(' ');
      if (s.tutorial === 107) {
        html(
          ' This NPC has either been subjugated or defeated in battle and is more or less completely brain-dead. Most cognitive functions have ceased and it needs physical directions to accomplish anything. <br>' +
            '<br> While this creature <em>can</em>' +
            ' participate in battle, it cannot wield any weapons other than "natural/fists."  ',
        );
      }
      text(' ');
      if (s.tutorial === 108) {
        text(' If you provide a $50+ Salary for this NPC, ');
        if (t.npc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        html(
          " will automatically train your other NPC's Performance, Singing and Dancing skills if those NPCs:<br>" +
            '<li>Are female.</li><li>Are not Shy.</li><li>Have Willpower 10+.</li>',
        );
        el('li', {}, () => {
          text('Have a Performance skill that is lower than ');
          show(t.girlnames, '_girlnames');
          text('.');
        });
        html('<br>');
        show(t.girlnames, '_girlnames');
        html(' Affection must be <strong>Friendly+</strong> for this effect to be active and ');
        el('strong', {}, () => {
          if (t.npc.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' cannot be assigned to another job');
        });
        html(
          '. <br><br> A higher Salary means a better success chance:<br><li><strong>$50-$299:</strong>' +
            ' 5% daily chance.</li><li><strong>$300-$499:</strong> 15% daily chance.</li><li><strong>' +
            '$500-$999:</strong> 20% daily chance.</li><li><strong>$1,000:</strong> 30% daily chance.</li><br>' +
            ' Extroverted NPCs gain an additional +10% success chance. ',
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial >= 111 && s.tutorial <= 119) {
    el('div', { id: 'wrapper2' }, () => {
      if (s.tutorial === 111) {
        if (s.ver >= 10830) {
          text(' ');
          t.will = t.npc.willpower;
          text(' ');
          if (t.npc.traitpure <= 24) {
            t.will = 0;
          }
          text(' ');
        }
        el('h3', {}, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              text('- ');
              if (t.sex === 0) {
                text('HEAD MAID');
              } else {
                text('BUTLER');
              }
              text(' –');
            });
          });
        });
        html(
          '<hr><div class="row"> <div class="questright padd70left future tex18px"> <strong>' +
            'Daily income:</strong> None<br> <strong>Hours:</strong> Special<br> </div>' +
            ' <div class="questleft future tex18px"> <strong>Age:</strong> Any<br> <strong>Risks:</strong>' +
            ' <div class="green">None</div> </div> </div><br>',
        );
        if (t.sex === 0) {
          html(
            ' The title of <strong>Head Maid</strong>' +
              " is only available for assigned House Maids. It is a very respectable title that'll bestow a maid with much responsibility. A Head Maid governs all other maids and may affect Household Depravity and Efficiency. <br>" +
              '<br><strong>EFFECTS</strong><ul> <li><strong>Head Maid</strong>' +
              ' has a chance (50%) to increase her own Perfectionist Trait Value (+1/day) If her Discipline is 50+, her Happiness is 50+ and her WILLPOWER is 25+. </li>' +
              ' <li>' +
              "A Malevolent or unkind (24 or less) Head Maid will decrease (15% chance per day) other maids' WILLPOWER down to 0, if those maids' WILLPOWER is lower than the Head Maid's.</li>" +
              ' <li>' +
              "A Pure or Kind (60+) Head Maid will increase (15% chance per day) other maids' WILLPOWER up to her own WILLPOWER.</li>" +
              ' <li>' +
              "A Head Maid will increase (15% chance per day) other maids' Discipline up to her own Discipline. </li>" +
              ' </ul><br><strong>HOUSEHOLD EFFECTS</strong><ul> <li><strong>If Head Maid is Malevolent:</strong>' +
              " +1 Depravity/day. </li> <li><strong>If Head Maid's Discipline is 60+:</strong>" +
              " +1 Efficiency/day. </li> <li><strong>If Head Maid's Domestic skill is 60+:</strong>" +
              " -$3 Maintenance/day. </li> <li><strong>If Head Maid's Domestic skill is 90+:</strong>" +
              ' -$5 Maintenance/day. </li> <li><strong>If Head Maid has Workaholic trait:</strong>' +
              ' +4 Influence/day. </li> </ul><br><strong>RISKS</strong><ul> <li><strong>' +
              "If Head Maid's Domestic skill is below 20 or if her Intelligence is below 30:</strong>" +
              ' +$5 Maintenance/day. </li> <li><strong>If Head Maid has Malevolent trait:</strong>' +
              " -1 Happiness (15%) for slaves and maids with a lower WILLPOWER than Head Maid's. </li> </ul>",
          );
        } else {
          html(
            '  The <strong>Butler</strong>' +
              " title is only available for assigned footmen. It is a distinguished title, at least among the working classes, that'll bestow a man with much responsibility. A Butler governs all other footmen and may affect Household Depravity and Efficiency. He's also a close ally to his Lord. Tending to his well-being is always a Butler's first duty.   <br>" +
              '<br><strong>NPC EFFECTS</strong><ul> <li><strong>The Butler</strong>' +
              ' has a chance (50%) to increase his own Perfectionist Trait Value (+1/day) If his Discipline is 50+, his Happiness is 50+ and his WILLPOWER is 25+. </li>' +
              ' <li>' +
              "A Malevolent or unkind (24 or less) Butler will decrease (15% chance per day) other footmens' WILLPOWER down to 0, if those footmens' WILLPOWER is lower than the Butler's.</li>" +
              ' <li>' +
              "A Pure or Kind (60+) Butler will increase (15% chance per day) other footmens' WILLPOWER up to his own WILLPOWER.</li>" +
              ' <li>' +
              "A Butler will increase (15% chance per day) other footmens' Discipline up to his own Discipline. </li>" +
              " </ul><br><strong>MC EFFECTS</strong><ul> <li>If Butler's Affection is Amiable+ <em>and</em>" +
              ' his INTELLIGENCE is 60+, the MC always wakes up with the <strong>Good start</strong>' +
              ' ability (+2 bonus to all combat, seduction and persuasion rolls).</li> </ul><br><strong>' +
              'HOUSEHOLD EFFECTS</strong><ul> <li><strong>If Butler is Malevolent:</strong> +2 Depravity/day. </li>' +
              " <li><strong>If Butler's Discipline is 60+:</strong> +1 Efficiency/day. </li> <li><strong>" +
              "If Butler's Administration skill is 60+:</strong> -$3 Maintenance/day. </li> <li><strong>" +
              "If Butler's Administration skill is 90+:</strong> -$5 Maintenance/day. </li> <li><strong>" +
              'If Butler has Workaholic trait:</strong> +4 Influence/day. </li> </ul><br><strong>RISKS</strong><ul>' +
              ' <li><strong>' +
              "If the Butler's Administration skill is below 20 or if his Intelligence is below 30:</strong>" +
              ' +$10 Maintenance/day. </li> <li><strong>If the Butler has Malevolent trait:</strong>' +
              " -1 Happiness (15%) for slaves and footmen with a lower WILLPOWER than the Butler's. </li> </ul>",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 112) {
        html(
          '<h3><center><strong>- PANTRY GIRL –</strong></center></h3><hr><div class="row">' +
            ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> None<br> <strong>' +
            'Hours:</strong> Special<br> </div> <div class="questleft future tex18px"> <strong>Age:</strong>' +
            ' Any<br> <strong>Risks:</strong> <div class="green">None</div> </div> </div><br><strong>' +
            'The pantry girl</strong>' +
            " has responsibility for buying groceries and may lead a team of other girls (if available) in the kitchen. She's also working together with a designated head chef, meaning her Domestic skill can either negatively or positively influence the success chance of your dinner events and chef-related Happiness/Flair increases. <br>" +
            '<br><strong>Benefits</strong><br><strong>- If Domestic skill is 80+:</strong>' +
            ' NPCs eat 1R less/day (minimum 1).<br><strong>- If Domestic skill is 60+:</strong>' +
            ' Food luxuries cost 25% less.<br><strong>- If Domestic skill is 50+:</strong>' +
            ' +15 success chance during dinner parties, IF slave is assigned as a servant.<br><br><strong>' +
            'Risks:</strong><br><strong>- If Domestic skill is below 20:</strong>' +
            ' Pantry girl spoils one extra Ration per day.<br><strong>- If Domestic skill is below 20 <em>' +
            'and</em> Intelligence is below 30:</strong>' +
            ' Small risk of food poisoning (0.5%/day). A food poisoning will injure the MC and all other slaves with 15 Health points.<br>' +
            '<br> This title can only be assigned to slaves, servants or family members.  <br><br>' +
            ' There are no personal risks involved other than what her Master might decide happens during breaks. ',
        );
      }
      text(' ');
      if (s.tutorial === 113) {
        html(
          '<h3><center><strong>- QUARTERMASTER –</strong></center></h3><hr><div class="row">' +
            ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> None<br> <strong>' +
            'Hours:</strong> Special<br> </div> <div class="questleft future tex18px"> <strong>Age:</strong>' +
            ' Any<br> <strong>Risks:</strong> <div class="green">None</div> </div> </div><br><strong>' +
            'The quartermaster</strong> is your Aide-de-camp. ',
        );
        if (t.sex === 0) {
          text("She's");
        } else {
          text("He's");
        }
        text(' often a seasoned warrior that helps ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' patron in combat and with other combat-related chores.  <br><br><strong>BENEFITS</strong><br>');
        el('ul', {}, () => {
          el('li', {}, () => {
            html('<strong>If Ranged or Melee skill is 80+:</strong> MC receives a +10 hit chance in combat, if ');
            show(t.girlname, '_girlname');
            text(' is appointed as follower, is conscious and has a Neutral or higher Affection.');
          });
          el('li', {}, () => {
            html('<strong>If Medicine skill is 40+:</strong> MC heals an additional 5 Health points per day, if ');
            show(t.girlname, '_girlname');
            text(' is conscious and has a Neutral or higher Affection. ');
          });
          html(
            '<li><strong>If Science skill is 50+ and Anvil is installed:</strong>' +
              ' All basic NON-UPGRADED armors belonging to the MC regenerate one Soak point per day. This ability does not affect high-end armors like Combat Weave, DuraPlate or Stealth armor. </li>' +
              '<li><strong>If Science skill is 80+ and Anvil is installed:</strong>' +
              ' All high-tier armors belonging to the MC regenerate one Soak point per day. <strong>Note!</strong>' +
              ' Each Soak regenerated will automatically remove $80 from your Inventory! </li><li><strong>' +
              'If Science skill is 80+ and Laboratory is installed:</strong>' +
              " The MC's WEGA armor is instantly repaired up to its max Soak if <em>current</em>" +
              ' WEGA Soak is 30 or less. Requires at least one unit of Durasteel and 300+ nanites. </li><li>' +
              'Quartermasters have a 15% chance to increase their own Perfectionist Trait Value (+1/day) If Discipline is 50+, Happiness is 50+ and WILLPOWER is 25+. </li>',
          );
        });
        html('<strong>RISKS</strong><br>');
        el('ul', {}, () => {
          el('li', {}, () => {
            html(
              '<strong>If Ranged <em>and</em> Melee skill is below 20:</strong>' +
                ' MC receives a -10 hit chance in combat, if ',
            );
            show(t.girlname, '_girlname');
            text(' is appointed as a Follower and is conscious. ');
          });
          html(
            '<li><strong>If Intelligence is below 30:</strong>' +
              ' All enemies have a +10 bonus to hit the quartermaster during combat. </li>',
          );
        });
      }
      text(' ');
      if (s.tutorial === 114) {
        html(
          '<h3><center><strong>- SLAVE MISTRESS –</strong></center></h3><hr><div class="row">' +
            ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> None<br> <strong>' +
            'Hours:</strong> Special<br> </div> <div class="questleft future tex18px"> <strong>Age:</strong>' +
            ' Any<br> <strong>Risks:</strong> <div class="green">None</div> </div> </div><br>' +
            ' You can appoint your wife as the main slave trainer in your household, should you want to occupy yourself with other tasks. Her immediate training focus is limited to your two active household slaves (top slots). <br>' +
            '<br>' +
            " An advanced set of scripts govern whether your wife will be successful or not, and what kind of slaves she'll produce. <br>" +
            '<br><strong>Base success</strong><br>' +
            ' Her main attribute while training slaves is INTELLIGENCE. A clever wife will be genuinely good at forming her subordinates, while a stupid bimbo will be close to worthless. Other factors also contribute to her base success chance: <br>' +
            '<br> - Being very Kind (60+) gives a -10 base chance.<br>' +
            ' - Discipline 50+ gives a +10 base chance.<br>' +
            ' - Discipline 80+ gives an additional +15 base chance.<br>' +
            ' - Being Soulmate to her husband gives a +15 base chance.<br><br><strong>Training template</strong>' +
            '<br>' +
            " Your wife's AI will follow one specific training template based on your actions, her traits and her attributes/skills. This template can change based on how you've treated her, or if anything makes her rethink her current character (like lowered Corruption or Willpower). <br>" +
            '<br><em><strong>Cock-hungry whores Template</strong></em><br>' +
            ' Executes if Nymphomaniac Trait is active OR Corruption is above 50.<br><br>' +
            ' - Wife will try to persuade your slaves to appreciate anal and vaginal sex up to her own level.<br>' +
            " - Wife will try to increase your slaves' Corruption up to her own level.<br>" +
            ' - Small daily chance that your slaves will increase their Nymphomaniac Trait value.<br><br><em>' +
            '<strong>Warrior pack Template</strong></em><br>' +
            ' Executes if Corruption is below 50, Nymphomaniac trait is inactive and her Melee or Ranged skill is above 50. <br>' +
            '<br>' +
            " - Wife will train your slaves in Melee and Ranged, up to her own level. She'll also try to increase their Strength and Dexterity. <br>" +
            '<br><em><strong>Servants first Template</strong></em><br>' +
            ' Executes if neither of the above is true, and Discipline is above 29. <br><br>' +
            ' - Wife will try to train your slaves up to her own Domestic and Gardening skill levels. <br><br>' +
            '<strong>Base training</strong><br>' +
            ' In addition to switching between templates, your appointed slave mistress will always affect her slaves in the following skills/stats: <br>' +
            "<br> - Lower your slaves' WILLPOWER down to her own value in that Attribute.<br>" +
            " - Raise or lower your slaves' Affection toward you, down or up to her own value.<br>" +
            " - A wife with the Malevolent trait or a Kindness below 20 has a 20% chance of lowering her slaves' Happiness (down to a minimum of 8) - IF your wife's WILLPOWER is higher than the affected slave's.<br>" +
            '<br><strong>Radiance effects</strong><br>' +
            " While your wife's focus rests mainly on your two active slaves, her attributes, traits and skills will affect ALL slaves in smaller ways. <br>" +
            '<br> A wife with Kindness 60+ and Affection Friendly+:<br><br>' +
            " - Raises other slaves' Happiness by one point per day, up to a maximum of 80.<br>" +
            " - Has a 25% chance to raise other slaves' Affection toward you, if their Anger is Upset or lower, up to Loving.<br>" +
            " - Has a 25% chance to lower a Malevolent trait, if her WILLPOWER is greater than the Malevolent slave's WILLPOWER.<br>",
        );
      }
      text(' ');
      if (s.tutorial === 115) {
        if (s.ver >= 10830) {
          text(' ');
          t.heraldskill = 0;
          text(' ');
          t.heraldskill += t.npc.int;
          text(' ');
          t.heraldskill += t.npc.charisma;
          text(' ');
          t.heraldskill += t.npc.beauty;
          text(' ');
          t.heraldskill += t.npc.per;
          text(' ');
          t.heraldskill /= 4;
          text(' ');
          t.heraldskill = Math.round(t.heraldskill);
          text(' ');
          if (t.npc.age <= 16) {
            t.heraldskill -= 15;
          }
          text(' ');
          if (t.npc.status <= 2) {
            t.heraldskill -= 15;
          }
          text(' ');
          if (t.npc.traitstarlet >= 70) {
            t.heraldskill += 15;
          }
          text(' ');
          if (t.npc.warfame >= 200) {
            t.heraldskill += 10;
          }
          text(' ');
          if (t.npc.warfame >= 600) {
            t.heraldskill += 10;
          }
          text(' ');
          if (t.npc.actnpc === s.firstwife && s.credit >= 10000 && t.npc.int >= 50) {
            t.heraldskill += 20;
          }
          text(' ');
          if (t.npc.prest >= 100) {
            t.heraldskill += 10;
          }
          text(' ');
          if (t.npc.prest >= 300) {
            t.heraldskill += 10;
          }
          text(' ');
        }
        html('<h3><center><strong>- HERALD -</strong></center></h3><hr>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'questright padd70left future tex18px' }, () => {
            html('<strong>Daily income:</strong> None<br><strong>Hours:</strong> 9 AM to 5 PM<br>');
            if (s.ver >= 10830) {
              el('strong', {}, () => {
                text('Herald skill (');
                show(s.girlname, '$girlname');
                text('):');
              });
              text(' ');
              show(t.heraldskill, '_heraldskill');
              html('<br>');
            }
          });
          el('div', { class: 'questleft future tex18px' }, () => {
            html(
              '<strong>Age:</strong> Any<br><strong>Risks:</strong><div class="green">None</div><br><strong>' +
                'Req. Affection:</strong> ',
            );
            if (t.npc.masterlove >= 20) {
              text('Uninterested+');
            } else {
              html('<div class="red">Uninterested+</div>');
            }
            html('<br>');
          });
        });
        html(
          '<br>' +
            " A Herald travels Ikaanos, spreading his or her household's good name, hoping to increase its status and influence within a broad number of factions. It's a rather costly endeavor but the price might be worth it as a skilled, and especially beautiful, Herald could possibly boost your Influence with several points per day. <br>" +
            '<br>' +
            ' An active Herald will always provide you with +2 Influence, regardless of Attributes and skills. <br>' +
            '<br> A Herald must also be devoted to and believe in House ',
        );
        show(s.pcLastName, '$pcLastName');
        html(
          ". Having an Affection that's below Neutral, or any accumulated Anger, will disable all effects from this assignment. <br>" +
            '<br><strong>HERALD SKILL</strong><br>' +
            " A Herald's skill is calculated by (INTELLIGENCE + CHARISMA + BEAUTY + Performance skill)/4. It is further modified by:  <br>" +
            '<br><li><strong>Age below 17:</strong> -15.</li><li><strong>Slave or Convict status:</strong>' +
            ' -15.</li><li><strong>Starlet Trait:</strong> +15.</li><li><strong>Fame 200+:</strong> +10.</li><li>' +
            '<strong>Fame 600+:</strong> +10.</li><li><strong>Prestige 100+:</strong> +10.</li><li><strong>' +
            'Prestige 300+:</strong> +10.</li><li><strong>' +
            'If Herald is First Wife, her INT is 50+ and Influence 10,000+:</strong> +20.</li><br>',
        );
        if (s.ver >= 10830) {
          text(' ');
          t.heraldskill /= 4;
          text(' ');
          t.totp = t.heraldskill;
          text(' ');
          if (s.masterlove <= 29 || s.scarefactor >= 1) {
            t.totp = 0;
          }
          text(' ');
          t.totp = Math.round(t.totp);
          text(' With ');
          show(s.girlname, '$girlname');
          text(" as your herald, you'll gain a total of ");
          el('strong', {}, () => {
            show(t.totp, '_totp');
            text(' points');
          });
          text(' of Influence/day (Herald skill/4). ');
        } else {
          html(
            ' <strong>INFLUENCE MODIFICATIONS</strong><br><li>' +
              ' Intelligence 50+ provides an additional 2 Influence points. </li><li>' +
              ' Intelligence 70+ provides an additional 2 Influence points. </li><li>' +
              ' Intelligence 90+ provides an additional 4 Influence points. </li><li>' +
              ' Discipline 50+ provides an additional 2 Influence points. </li><li>' +
              ' Discipline 85+ provides an additional 2 Influence points. </li><li>' +
              ' Academics 50+ provides an additional 2 Influence points. </li><li>' +
              ' Base Beauty 50+ provides an additional 2 Influence points. </li><li>' +
              ' Base Beauty 80+ provides an additional 2 Influence points. </li><li>' +
              ' Charisma 50+ provides an additional 2 Influence points. </li><li>' +
              ' Charisma 80+ provides an additional 4 Influence points. </li><li>' +
              ' Having the status of Wife provides an additional 4 Influence points. </li>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 116) {
        html(
          '<h3><center><strong>- STEWARDESS –</strong></center></h3><hr><div class="row">' +
            ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> None<br> <strong>' +
            'Hours:</strong> 8 AM to 3 PM<br> </div> <div class="questleft future tex18px"> <strong>Age:</strong>' +
            ' Any<br> <strong>Risks:</strong> <div class="green">None</div> </div> </div><br>' +
            " A Stewardess sees to her household's economics and has the main responsibility to streamline your accounting by minimizing expenditures and other costly factors. She'll also indulge in petty investments that could give you a small, randomized extra income each day, based on her Domestic, INTELLIGENCE and Educational skills. <br>" +
            '<br><strong>Effects</strong><br>' +
            " A Stewardess with INTELLIGENCE 60+ will reduce Maintenance with up to $5/day and raise all incomes from Investments with at least $10/day, if your total revenue is above $100. This multiplier will further increase if your wife's INTELLIGENCE is 70+. <br>" +
            '<br><strong>Random investments</strong><br>' +
            ' Your wife will actively try to strike deals with vendors, resellers and traveling merchants during her busy hours. The chance (base: INTELLIGENCE) for a successful deal can be further modified by:<br>' +
            '<br> - The amount of cash in her <strong>Coffer</strong>' +
            '. Having zero dollars gives a -160 penalty, while having below $500 gives a -80 penalty. Her coffer modification turns positive after reaching $5,000, and receives another noticeable bump after $15,000. <br>' +
            ' - Discipline 50+ provides a +10 chance modification.<br>' +
            ' - Discipline 80+ provides a +15 chance modification.<br>' +
            ' - Affection Soulmate+ provides a +15 chance modification.<br>',
        );
      }
      text(' ');
      if (s.tutorial === 117) {
        el('h3', {}, () => {
          el('center', {}, () => {
            el('strong', {}, () => {
              text('- ');
              if (t.npc.sex === 0) {
                text('NANNY');
              } else {
                text('MANNY');
              }
              text(' –');
            });
          });
        });
        html(
          '<hr><div class="row"> <div class="questright padd70left future tex18px"> <strong>' +
            'Daily income:</strong> None<br> <strong>Hours:</strong> Special<br> </div>' +
            ' <div class="questleft future tex18px"> <strong>Age:</strong> Any<br> <strong>Risks:</strong>' +
            ' <div class="green">None</div> </div> </div><br> A ',
        );
        if (t.npc.sex === 0) {
          text('nanny');
        } else {
          text('manny');
        }
        html(
          "'s main occupation is to see to and care for the Master's children – regarding both their needs and education. <br>" +
            '<br> A ',
        );
        if (t.npc.sex === 0) {
          text('nanny');
        } else {
          text('manny');
        }
        html(
          ' slowly adds <em>points</em>' +
            " to the offspring creation engine. These points are vital for deciding your kids' starting attributes, skills and traits. <br>" +
            '<br>',
        );
        show(t.npc.girlnames, '_npc.girlnames');
        html(' offspring creation point modifiers: <br><br>');
        t.war = 0;
        t.phys = 0;
        t.cor = 0;
        t.will = 0;
        t.dis = 0;
        t.int = 0;
        t.edu = 0;
        t.sur = 0;
        if (t.npc.melee <= 24 || t.npc.ranged <= 24) {
          t.war -= 1;
        }
        if (t.npc.melee >= 60 || t.npc.ranged >= 60) {
          t.war += 3;
        }
        if (t.npc.melee >= 90 || t.npc.ranged >= 90) {
          t.war += 2;
        }
        if (t.npc.dex <= 24 || t.npc.str <= 24) {
          t.phys -= 1;
        }
        if (t.npc.dex >= 60 || t.npc.str >= 60) {
          t.phys += 3;
        }
        if (t.npc.dex >= 90 || t.npc.str >= 90) {
          t.phys += 2;
        }
        if (t.npc.likesadist <= 14 || t.npc.traitpure >= 75) {
          t.cor -= 1;
        }
        if (t.npc.likesadist >= 60) {
          t.cor += 3;
        }
        if (t.npc.willpower <= 14) {
          t.will -= 1;
        }
        if (t.npc.willpower >= 60) {
          t.will += 3;
        }
        if (t.npc.discipline <= 24) {
          t.dis -= 1;
        }
        if (t.npc.discipline >= 60) {
          t.dis += 3;
        }
        if (t.npc.int <= 24) {
          t.int -= 1;
        }
        if (t.npc.int >= 60) {
          t.int += 3;
        }
        if (t.npc.int >= 90) {
          t.int += 2;
        }
        if (t.npc.tech <= 24 || t.npc.aca <= 24) {
          t.edu -= 1;
        }
        if (t.npc.tech >= 60 || t.npc.aca >= 60) {
          t.edu += 3;
        }
        if (t.npc.tech >= 90 || t.npc.aca >= 90) {
          t.edu += 2;
        }
        if (t.npc.survival <= 24) {
          t.sur -= 1;
        }
        if (t.npc.survival >= 60) {
          t.sur += 3;
        }
        if (t.npc.survival >= 90) {
          t.sur += 2;
        }
        el('li', {}, () => {
          html('<strong>Combat school:</strong> ');
          if (t.war >= 0) {
            text('+');
          }
          show(t.war, '_war');
          text('.');
        });
        el('li', {}, () => {
          html('<strong>Physical training:</strong> ');
          if (t.phys >= 0) {
            text('+');
          }
          show(t.phys, '_phys');
          text('. ');
        });
        el('li', {}, () => {
          html('<strong>Discipline:</strong> ');
          if (t.dis >= 0) {
            text('+');
          }
          show(t.dis, '_dis');
          text('. ');
        });
        el('li', {}, () => {
          html('<strong>Free thinking:</strong> ');
          if (t.will >= 0) {
            text('+');
          }
          show(t.will, '_will');
          text('. ');
        });
        el('li', {}, () => {
          html('<strong>Mental training:</strong> ');
          if (t.int >= 0) {
            text('+');
          }
          show(t.int, '_int');
          text('. ');
        });
        el('li', {}, () => {
          html('<strong>Education:</strong> ');
          if (t.edu >= 0) {
            text('+');
          }
          show(t.edu, '_edu');
          text('. ');
        });
        el('li', {}, () => {
          html('<strong>Corruption:</strong> ');
          if (t.cor >= 0) {
            text('+');
          }
          show(t.cor, '_cor');
          text('. ');
        });
        el('li', {}, () => {
          html('<strong>Adventures:</strong> ');
          if (t.sur >= 0) {
            text('+');
          }
          show(t.sur, '_sur');
          text('. ');
        });
        html('<br> This title can only be assigned to slaves, servants or family members. ');
        if (t.npc.girlid === 51) {
          show(t.girlname, '_girlname');
          text(' is willing to take on the title of Nanny, however.');
        }
        html(
          '<br><br>' +
            ' There are no special risks involved other than what her Master might decide happens during breaks. <br>' +
            '<br> Assigning a ',
        );
        if (t.npc.sex === 0) {
          text('nanny');
        } else {
          text('manny');
        }
        text(
          " to a household without children below the age of ten has a small chance to increase your wife's Happiness. ",
        );
      }
      text(' ');
      if (s.tutorial === 118) {
        html(
          '<h3><center><strong>- FLOOR CRAWLER –</strong></center></h3><hr><div class="row">' +
            ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> None<br> <strong>' +
            'Hours:</strong> Special<br> </div> <div class="questleft future tex18px"> <strong>Age:</strong>' +
            ' Any<br> <strong>Risks:</strong> <div class="red">High</div> </div> </div><br>' +
            ' Floor crawlers are the lowest form of slaves in Ikaanos – tasked to clean and satisfy all other members in a household. <br>' +
            '<br> Assigning ',
        );
        show(t.girlname, '_girlname');
        html(
          ' as a Floor crawler comes with certain risks that depend on the actual numbers of other slaves and NPCs currently under your command. <br>' +
            '<br>',
        );
        el('div', { class: 'padd10left' }, () => {
          html(
            '<strong>-</strong> An NPC needs to have either <strong>Corruption 40+</strong> or a <strong>' +
              'WILLPOWER below 25</strong> if you want to appoint her as a Floor crawler.<br><strong>-</strong>' +
              ' <strong>A Corruption below 40</strong>' +
              ' quickly decreases her Happiness and Affection toward you. Her Humiliation also increases with 2 points per day, regardless of Corruption. <br>' +
              '<strong>-</strong> <strong>Too many NPCs and actively participating slaves (see below)</strong>' +
              " decrease Health and sexual wear faster than what the Floor crawler's body is able to naturally regenerate. <br>" +
              '<strong>-</strong> <strong>If her Affection toward you is below Amiable</strong>, ',
          );
          show(t.girlname, '_girlname');
          html(
            "'s Fear will increase as long as she's assigned as a Floor crawler. <br><strong>-</strong>" +
              ' Being assigned as a Floor crawler speeds up <strong>Defiance deterioration</strong>. <br>',
          );
        });
        html(
          "<br><br> A Floor crawler's willingness and skill is determined by her Corruption value. <br><br>" +
            ' All household NPCs with either <strong>Corruption 40+</strong>, the <strong>' +
            'Perverted Trait</strong> <em>or</em> the <strong>Nymphomaniac trait</strong>' +
            ' take advantage of a floor crawler to satisfy themselves. This can quickly increase <strong>' +
            'Sexual wear</strong> and lower <strong>Health</strong> if kept unchecked. <br><br>' +
            " Actively participating NPCs have a chance to increase their Happiness and Affection toward you, based on the Floor crawler's skill and devotion. <br>" +
            '<br>' +
            " There's no limit to how many active Floor crawlers you can have in your household. Two or more Floor crawlers also take advantage of each other if their Corruption is 40+. Having more than one Floor crawler also distributes sexual wear among the assigned girls. <br>" +
            '<br><strong>EFFECTS</strong><br><div class="padd10left"> <strong>-</strong>' +
            ' Increases sexual wear depending on workload.<br> <strong>-</strong>' +
            ' Increases sexual experience (cap: 100) depending on workload.<br> <strong>-</strong>' +
            ' Has a 50% chance to increase the <strong>Jaded Trait</strong> if Corruption is below 30.<br>' +
            ' <strong>-</strong> Has a 20% chance to increase STAMINA (cap: 100) if workload is 10+.<br> </div>',
        );
      }
      text(' ');
      if (s.tutorial === 119) {
        t.busshow = 0;
        if (s.stokkeen4 === 2) {
          text(' ');
          if (s.rebbus2 >= 1) {
            t.bus1 = 15;
          }
          text(' ');
          if (s.rebbus2 >= 1 && s.ownreb === 1) {
            t.busshow += 15;
          }
          text(' ');
        }
        if (s.wateryen3 === 2) {
          text(' ');
          if (s.rebbus2 >= 1 && s.ownreb === 1) {
            t.busshow += 8;
          }
          text(' ');
          if (s.rebbus2 >= 1) {
            t.bus2 = 8;
          }
          text(' ');
        }
        if (s.kaseytrade >= 2) {
          text(' ');
          if (s.rebbus2 >= 1 && s.ownreb === 1) {
            t.busshow += 15;
          }
          text(' ');
          if (s.rebbus2 >= 1) {
            t.bus3 = 15;
          }
          text(' ');
        }
        if (s.kaseytrade >= 3) {
          text(' ');
          if (s.rebbus2 >= 1 && s.ownreb === 1) {
            t.busshow += 15;
          }
          text(' ');
          if (s.rebbus2 >= 1) {
            t.bus3 += 15;
          }
          text(' ');
        }
        if (s.kaseytrade >= 4) {
          text(' ');
          if (s.rebbus2 >= 1 && s.ownreb === 1) {
            t.busshow += 15;
          }
          text(' ');
          if (s.rebbus2 >= 1) {
            t.bus3 += 15;
          }
          text(' ');
        }
        if (s.geroinvest >= 1) {
          text(' ');
          if (s.rebbus2 >= 1 && s.ownreb === 1) {
            t.busshow += 25;
          }
          text(' ');
          if (s.rebbus2 >= 1) {
            t.bus4 = 25;
          }
          text(' ');
        }
        if (s.stralsund >= 1) {
          text(' ');
          if (s.rebbus2 >= 1 && s.ownreb === 1) {
            t.busshow += 15;
          }
          text(' ');
          if (s.rebbus2 >= 1) {
            t.bus5 = 15;
          }
          text(' ');
        }
        if (s.roobus >= 1) {
          text(' ');
          if (s.rebbus2 >= 1 && s.ownreb === 1) {
            t.busshow += 150;
          }
          text(' ');
          if (s.rebbus2 >= 1) {
            t.bus6 = 150;
          }
          text(' ');
        }
        if (s.waltbus >= 1) {
          text(' ');
          if (s.rebbus2 >= 1 && s.ownreb === 1) {
            t.busshow += 350;
            text(' ');
          }
          text(' ');
          if (s.rebbus2 >= 1) {
            t.bus7 = 350;
            text(' ');
          }
          text(' ');
        }
        if (s.rebbus2 >= 1 && s.wroolbus === 1) {
          t.busshow += 25;
          t.bus8 = 25;
          text(' ');
        }
        if (t.title === 6 || t.title === 13) {
          t.acti = true;
        }
        html('<h3><center><strong>- SKULDUGGERIST –</strong></center></h3><hr>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'questright padd70left future tex18px' }, () => {
            html('<strong>Increased yield:</strong> +$');
            show(t.busshow, '_busshow');
            html('<br><strong>Hours:</strong> Special<br>');
          });
          el('div', { class: 'questleft future tex18px' }, () => {
            html('<strong>Active:</strong> ');
            if (t.masterlove >= 50 && t.acti === true) {
              html('<div class="green">Yes</div>');
            } else {
              html('<div class="red">No</div>');
            }
            html('<br><strong>Risks:</strong><div class="green">Low</div>');
          });
        });
        html(
          '<br> If Rebecca is assigned as a <em>Skulduggerist</em>' +
            ", she'll work hard to increase all business yields for your household. Note that her added income will be temporarily paused if Affection drops below Friendly. ",
        );
        if (t.bus1 >= 1) {
          html(
            '<br><br>' +
              'Rebecca is currently supplying information about hidden routes for the bootleggers residing in Stokke Hills ',
          );
          el('strong', {}, () => {
            text('(+$');
            show(t.bus1, '_bus1');
            text('/day)');
          });
          text('.');
        }
        text(' ');
        if (t.bus2 >= 1) {
          html(
            '<br><br>' +
              "The Fälth brothers are currently paying Rebecca to organize a street gang of young Skandi boys who'll warn them about incoming threats ",
          );
          el('strong', {}, () => {
            text('(+$');
            show(t.bus2, '_bus2');
            text('/day)');
          });
          text('.');
        }
        text(' ');
        if (t.bus3 >= 1) {
          html(
            '<br><br>' +
              "The Germans of Kasey's park are very happy to pay Rebecca protection money. Her influence stops the raider gangs of West woods from attacking their caravans ",
          );
          el('strong', {}, () => {
            text('(+$');
            show(t.bus3, '_bus3');
            text('/day)');
          });
          text('.');
        }
        text(' ');
        if (t.bus4 >= 1) {
          html(
            '<br><br>' +
              'Gero Falkenstein is currently paying Rebecca for valuable information supplied by "Lobster Girls" – a local urchin gang ',
          );
          el('strong', {}, () => {
            text('(+$');
            show(t.bus4, '_bus4');
            text('/day)');
          });
          text('.');
        }
        text(' ');
        if (t.bus5 >= 1) {
          html(
            '<br><br>' +
              'Master Gerard of Straalsund is paying Rebecca a daily sum of money to keep his caravans from getting attacked by raiders in Darkmere ',
          );
          el('strong', {}, () => {
            text('(+$');
            show(t.bus5, '_bus5');
            text('/day)');
          });
          text('. ');
        }
        text(' ');
        if (t.bus6 >= 1) {
          html('<br><br>Rebecca is currently supplying Abbot Roo with a valuable smuggler contact ');
          el('strong', {}, () => {
            text('(+$');
            show(t.bus6, '_bus6');
            text('/day)');
          });
          text('.');
        }
        text(' ');
        if (t.bus7 >= 1) {
          html(
            '<br><br>' +
              'Rebecca has forged a bond between Mr. Walton and Adolf "Dead-eye" Suumbar, a renowned raider king that\'s in dire need of ammunition and weaponry ',
          );
          el('strong', {}, () => {
            text('(+$');
            show(t.bus7, '_bus7');
            text('/day)');
          });
          text('.');
        }
        text(' ');
        if (t.bus8 >= 1) {
          html(
            '<br><br>' +
              'One of Rebbeca\'s old comrades, "Nine-Finger Tina", is the girlfriend of the Wrool Cat Wrangler leader. This bond provides you with some extra revenue. ',
          );
          el('strong', {}, () => {
            text('(+$');
            show(t.bus8, '_bus8');
            text('/day)');
          });
          text('.');
        }
        text(' ');
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial >= 120 && s.tutorial <= 159) {
    el('div', { id: 'wrapper3' }, () => {
      el('center', {}, () => {
        el('h3', {}, () => {
          if (s.tutorial === 120) {
            text('- CAITLIN TENSOR -');
          }
          text(' ');
          if (s.tutorial === 121) {
            text('- ARIA BIANCHI -');
          }
          text(' ');
          if (s.tutorial === 122) {
            text('- MAI-LYNN OSHIRO -');
          }
          text(' ');
          if (s.tutorial === 123) {
            text('- ADORA SANOR -');
          }
          text(' ');
          if (s.tutorial === 124) {
            text('- STACEY MCCLUNG -');
          }
          text(' ');
          if (s.tutorial === 125) {
            text('- FARMER GIRL -');
          }
        });
      });
      html('<hr>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft left padd20right' }, () => {
          if (s.tutorial === 120) {
            html(
              ' You ask the slave keeper about the short-haired, pensive girl who studies you carefully as your eye moves expertly across her well-made female flesh. Although you sense she is anxious at the thought of becoming your property and uncomfortable in her nakedness, she nevertheless shows off her curves to you. <br>' +
                '<br><strong>Slave keeper:</strong> <em>' +
                "This one just arrived... I don’t know much about the woman's background, but her family didn’t seem like they were facing hardship when they brought her in. She’s well-mannered and she keeps herself clean, so I’m thinking she must have had a relatively affluent upbringing. She doesn't hold a certificate, but her degree of medical training puts her at about the same level as a licensed physician. <br>" +
                '<br>' +
                ' She’s asking what her master will expect of her when she is sold. I told her there are as many answers to that question as there are masters. However, she seems pretty clear about the fact that sex is a real possibility – and my impression is that she is actually okay with that, provided you respect her boundaries…  <br>' +
                '<br>' +
                ' I think there is a good chance you could start enjoying her "companionship" as soon as you get her home so long as you don’t get rough with her. I don’t get the feeling she wants to be a slave, but she’s been totally compliant so far. </em>' +
                ' ',
            );
          }
          text(' ');
          if (s.tutorial === 121) {
            html(
              " In a designated chamber, constantly watched by three veteran guards, the vigorous warrior princess Aria Bianchi stands proud and disdainful, looking at you like you're a potential enemy she has to deal with. One of the guards presents Aria with a smugness that cause even more anger to seep out from the girl's glaring eyes. <br>" +
                '<br><strong>Guard:</strong> <em>' +
                'This little bitch needs no further introduction. I see you\'re a Kymanto agent. Well, good luck with Miss Bianchi if you decide to purchase her. She\'ll need a million lashes and three cocks rammed up her holes constantly for ten years if you want to get out so much as a "sorry" from her.  <br>' +
                '<br>' +
                " You've been warned. This girl is like a feral wrool cat. And I gotta tell you, there are few men around here who could turn her into one of those submissive sluts that pass by this place every day. She's made of different material. </em>" +
                '   ',
            );
          }
          text(' ');
          if (s.tutorial === 122) {
            html(
              ' You walk around the docile-looking Asian woman known as Mai-Lynn and ask the slave keeper about her background.  <br>' +
                '<br>' +
                " She's holding her gaze obediently fixed at the floor, careful not to look her new Master straight in the eyes. This girl radiates obedience. <br>" +
                '<br><strong>Slave keeper:</strong><em>' +
                "This young lady sold herself into slavery to save her father's business from going bankrupt. Speak about coming from a corrupted family! Offering herself up completely like this in the name of her daddy. Haha… Anyway, this is not her first tour to the slave markets. Her recent Master put her up for sale here not long ago. Don’t know why he doesn’t want the sweet thing anymore…</em>" +
                ' ',
            );
          }
          text(' ');
          if (s.tutorial === 123) {
            html(
              ' You walk around the quiet, young woman known as Miss Adora Sanor and ask the slave keeper about her background. <br>' +
                '<br><strong>Guard:</strong> <em>' +
                "This young woman is a fine example of the unspoiled, blank canvasses that sometimes pass through Crystal Hills. Adora here's not been through much difficulties, as one can deduct from her innocent eyes, but she's still very docile and service-minded.  <br>" +
                '<br>' +
                " There's not much in the skill department, though, so you have some work to do if you decide to purchase her. </em>" +
                ' ',
            );
          }
          text(' ');
          if (s.tutorial === 124) {
            html(
              ' You approach the cell where Stacey McClung is currently holding up – a damp chamber far away from the comforts of her old estate. <br>' +
                '<br><strong>Guard:</strong> <em>' +
                "This woman here is supposedly a human encyclopedia. She's a top academist with insights that can rival The Academy's most prominent teachers. A bit feisty, hasn’t really revealed much about her past. Comes with a life-time slavery contract. A good investment! </em>" +
                '<br><br>',
            );
          }
          text(' ');
          if (s.tutorial === 125) {
            html(
              " You find a very special-looking girl locked inside one of the cells at the basement of Crystal Hills' slave house. <br>" +
                '<br><strong>Guard:</strong> <em>' +
                'This girl here was brought in by one of our slavers who got her off a country magistrate. She supposedly started a fire that burned down an establishment of some sort. I dunno the details – ask her if you want.  <br>' +
                '<br>' +
                " Her mind's sharp as flint though. Add an exceptional beauty and dexterous body to that and you understand why she's so highly valued. I understand if you can't muster the money right now.  </em>" +
                '<br><br>',
            );
          }
        });
        el('div', { class: 'vendorleft left padd20left padd10right' }, () => {
          el('div', { class: 'future' }, () => {
            html('<center> <strong>– PROMINENT SKILLS –</strong> </center><br>');
            if (s.tutorial === 120) {
              html(
                '<div class="padd70left"> <li>Very high Medicine skill.</li> <li>High INTELLIGENCE.</li> <li>' +
                  'Good survival skills.</li> <li>No obvious combat prowess.</li> </div><br><strong>Caitlin:</strong>' +
                  ' <em>' +
                  '"Should you choose to add me to your household, I\'m prepared to serve you with my labor, my skills and my body, if it pleases you, Sir. However, in return for that compliance I expect to be treated fairly and with a degree of respect." </em>' +
                  ' ',
              );
            }
            text(' ');
            if (s.tutorial === 121) {
              html(
                '<div class="padd70left"> <li>Very good Combat skills.</li> <li>Exceptionally Intelligent.</li> <li>' +
                  'Unyielding Willpower.</li> <li>No obvious domestic skills.</li> </div><br><strong>Aria:</strong>' +
                  ' <em>I used to eat guys like you for breakfast. Try me, asshole.</em> ',
              );
            }
            text(' ');
            if (s.tutorial === 122) {
              html(
                '<div class="padd70left"> <li>Very good Domestic skills.</li> <li>Very good Gardening skills.</li>' +
                  ' <li>Fairly good Performance skills.</li> <li>No obvious combat prowess.</li> </div><br><strong>' +
                  'Mai-Lynn:</strong> <em>' +
                  "I will bless my future household with complete servitude and devoted loyalty. Rest assured, Sir, that I'll do everything to satisfy you, be it domestic, tending to your garden or for… carnal pleasures.</em>" +
                  ' ',
              );
            }
            text(' ');
            if (s.tutorial === 123) {
              html(
                '<div class="padd70left"> <li>Good Domestic skills.</li> <li>Decent Discipline.</li> <li>' +
                  'No obvious combat prowess.</li> </div><br><strong>Adora:</strong> <em>' +
                  "I hope to be of service, Sir. I have very little experience when it comes to worldly things but I assure you I'll not be a disappointment in the kitchen, or when performing other chores that are expected of me.  </em>" +
                  ' ',
              );
            }
            text(' ');
            if (s.tutorial === 124) {
              html(
                '<div class="padd70left"> <li>Excellent Science and Academy skills.</li> <li>' +
                  'Unmatched Discipline and Intelligence.</li> <li>Medium combat prowess.</li> </div><br><strong>' +
                  'Stacey:</strong> ',
              );
              el('em', {}, () => {
                text('Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(
                  "! Please, get me out of here. They got to me. It's related to your brother. The searches I made. The people I contacted. Gods... I can't do this. I can't stand here while strangers stare at me like livestock. They make me stand naked in front of everyone who walks through those doors. They inspect me, discuss me, bargain over me... I'll repay you. I promise. I… I swear it on my father's name.",
                );
              });
              text(' ');
            }
            text(' ');
            if (s.tutorial === 125) {
              html(
                '<div class="padd70left"> <li>Excellent Intelligence.</li> <li>Virgin.</li> <li>' +
                  'Mediocre combat prowess.</li> </div><br><strong>Farmer girl:</strong> <em>' +
                  '(Looks at you with an eerie gaze) </em> ',
              );
            }
          });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial >= 160 && s.tutorial <= 169) {
    el('div', { id: 'wrapper3' }, () => {
      el('center', {}, () => {
        el('h3', {}, () => {
          if (s.tutorial === 160) {
            text('- SILVER TONGUE -');
          }
          text(' ');
          if (s.tutorial === 161) {
            text('- MASTER SCHOLAR -');
          }
          text(' ');
          if (s.tutorial === 162) {
            text('- ÜBERMENSCHEN -');
          }
          text(' ');
          if (s.tutorial === 163) {
            text('- MASTER OF WAR -');
          }
          text(' ');
          if (s.tutorial === 164) {
            text('- MAGNATE -');
          }
          text(' ');
          if (s.tutorial === 166) {
            text('- RISE FROM ASHES -');
          }
        });
      });
      html('<hr>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft left padd20right' }, () => {
          if (s.tutorial === 160) {
            html(
              " You've always managed to get your will through – it's either your unbelievably good looks or your sharp mind and manipulation techniques. You're very likable and all girls drop dead when they first lay their eyes on you. <br>" +
                '<br>' +
                " And the last couple of years have been easy. There have never been any problems obtaining a well-paid job that demands very little in terms of time and effort, and inheriting a house is just one additional check in your long list of good fortunes. Building an empire shouldn’t be too hard? You've certainly managed to succeed in every endeavor you've done so far.  ",
            );
          }
          text(' ');
          if (s.tutorial === 161) {
            html(
              " You belong to the elite among Ikaanos' learned clientele and have mastered the branches of Science and Academics. Professors come to you asking for advice and students flock to your classroom where they hungrily devour every syllable of their tutor's unprecedented knowledge.  <br>" +
                '<br>' +
                " You've been completely occupied by work for the past ten years and getting the chance to leave that rented apartment in Whitehaven and move into your old family mansion came as a new and interesting challenge. The apartment wasn’t too bad – a fancy 4-room suit in an old stone building – but it has been feeling a bit crammed lately, and your living accommodations didn't really represent the great man you actually are.   ",
            );
          }
          text(' ');
          if (s.tutorial === 162) {
            html(
              " While your brother might've strayed from the path, your father taught you the importance of always staying sharp, improving your skills and aiming for nothing else than perfect results in every endeavor you undertake. <br>" +
                '<br>' +
                " You've continued this lifestyle and managed to tune your body into a powerhouse and polished most skillsets to mastery – be it Science, Medicine or the art of pleasuring a woman. <br>" +
                '<br>' +
                " Inheriting the old family mansion from your sloppy brother is the final work you have to undertake before deeming yourself completely balanced in all parts of existence. But it's a long way there – building an empire takes time. But you know you're the perfect man for the job. ",
            );
          }
          text(' ');
          if (s.tutorial === 163) {
            html(
              ' What can you say? Some things come naturally. Like running around in the jungle for three years killing soldiers in the Border Wars, or fighting off hostile cultists while guarding caravans on desolate roads. <br>' +
                '<br>' +
                " You've killed hundreds of other fighters – if not thousands, and count yourself as one of Ikaanos foremost warriors. The letter telling you that you'd inherited your brother's old mansion, your birthplace, came as a surprise and you now have the opportunity to finally settle down and start repairing your family name – something Joseph never managed to do properly.  ",
            );
          }
          text(' ');
          if (s.tutorial === 164) {
            html(
              " You've always been one step ahead in life, catching opportunities, making investments and manipulating the markets to your favor. Over the last ten years, you've made a fortune on the Davidian-Ikaanos trade route, until the Border Wars at least, and managed to withdraw vast sums of money from The Bank of Ikaanos before things turned sour up north. <br>" +
                '<br>' +
                ' Your father was a decent man, but he never knew how to truly manage a household, which unfortunately spilled over to your brother, who thought he could become rich from running a slave harem and selling his goods for a profit. What dear Joseph never knew is that most slave trainers invest more money on their slaves than what they get in return. Buying trinkets, chocolate and fancy dinners to make them more compliant? Haha. Idiots. <br>' +
                '<br>' +
                "  The letter of inheritance gave you an opportunity to finally set things straight, and return your family's name to the respected list of names that'll be remembered in Ikaanos for centuries. ",
            );
          }
          text(' ');
          if (s.tutorial === 166) {
            html(
              " You've lost everything – even if it wasn’t much to lose in the first place. You have never had a particular focus and just barely escaped famine by working the lowest day shifts offered at Assembly plants and loading docks. <br>" +
                '<br>' +
                " There's no guarantee that you'll able to maintain the house recently inherited from your brother. Because you've certainly managed to screw up things before. <br>" +
                '<br>' +
                " This is Masters of Raana's toughest challenge. Can you thrust yourself out from the ashes and build a thriving empire from nothing? ",
            );
          }
        });
        el('div', { class: 'vendorleft left padd20left' }, () => {
          el('div', { class: 'future' }, () => {
            html('<center> <strong>– SKILLS AND SETTINGS –</strong> </center><br>');
            if (s.tutorial === 160) {
              html(
                '<div class="padd70left"> <li><strong>STRENGTH:</strong> 50.</li> <li><strong>STAMINA:</strong>' +
                  ' 75.</li> <li><strong>WILLPOWER:</strong> 75.</li> <li><strong>INTELLIGENCE:</strong> 80.</li> <li>' +
                  '<strong>BEAUTY:</strong> 75.</li> <li><strong>Ranged combat:</strong> 65.</li> <li><strong>' +
                  'Melee combat:</strong> 50.</li> <li><strong>Manipulate:</strong> 130.</li> <li><strong>' +
                  'CHARISMA:</strong> 130.</li> <li><strong>Copulation:</strong> 90.</li> <li><strong>' +
                  'Knowledge skills:</strong> 20-55.</li> <li><strong>Starting cash:</strong> $20,000.</li> <li>' +
                  '<strong>Starting Influence:</strong> 2,000.</li> </div><br>',
              );
            }
            text(' ');
            if (s.tutorial === 161) {
              html(
                '<div class="padd70left"> <li><strong>Starts with Academy assignment.</strong></li> <li><strong>' +
                  'STRENGTH:</strong> 65.</li> <li><strong>STAMINA:</strong> 80.</li> <li><strong>DEXTERITY:</strong>' +
                  ' 65.</li> <li><strong>WILLPOWER:</strong> 95.</li> <li><strong>INTELLIGENCE:</strong> 130.</li> <li>' +
                  '<strong>Ranged combat:</strong> 65.</li> <li><strong>Melee combat:</strong> 65.</li> <li><strong>' +
                  'Academics:</strong> 130.</li> <li><strong>Science:</strong> 120.</li> <li><strong>Medicine:</strong>' +
                  ' 50.</li> <li><strong>Manipulate:</strong> 80.</li> <li><strong>CHARISMA:</strong> 70.</li> <li>' +
                  '<strong>Starting cash:</strong> $55,000.</li> <li><strong>Starting Influence:</strong> 9,500.</li>' +
                  ' </div><br>',
              );
            }
            text(' ');
            if (s.tutorial === 162) {
              html(
                '<div class="padd70left"> <li><strong>STRENGTH:</strong> 95.</li> <li><strong>STAMINA:</strong>' +
                  ' 95.</li> <li><strong>DEXTERITY:</strong> 95.</li> <li><strong>WILLPOWER:</strong> 100.</li> <li>' +
                  '<strong>INTELLIGENCE:</strong> 95.</li> <li><strong>Ranged combat:</strong> 90.</li> <li><strong>' +
                  'Melee combat:</strong> 90.</li> <li><strong>Academics:</strong> 75.</li> <li><strong>' +
                  'Science:</strong> 75.</li> <li><strong>Medicine:</strong> 65.</li> <li><strong>Manipulate:</strong>' +
                  ' 95.</li> <li><strong>CHARISMA:</strong> 75.</li> <li><strong>Copulation:</strong> 85.</li> <li>' +
                  '<strong>Starting cash:</strong> $25,000.</li> <li><strong>Starting Influence:</strong> 2,300.</li>' +
                  ' <li><strong>HEALING IMPLANT (MARK I).</strong></li> </div><br>',
              );
            }
            text(' ');
            if (s.tutorial === 163) {
              html(
                '<div class="padd70left"> <li><strong>STRENGTH:</strong> 100.</li> <li><strong>STAMINA:</strong>' +
                  ' 95.</li> <li><strong>DEXTERITY:</strong> 95.</li> <li><strong>WILLPOWER:</strong> 70.</li> <li>' +
                  '<strong>INTELLIGENCE:</strong> 65.</li> <li><strong>Ranged combat:</strong> 110.</li> <li><strong>' +
                  'Melee combat:</strong> 105.</li> <li><strong>Manipulate:</strong> 75.</li> <li><strong>' +
                  'CHARISMA:</strong> 55.</li> <li><strong>Survival:</strong> 75.</li> <li><strong>' +
                  'Knowledge skills:</strong> 25-45.</li> <li><strong>Starting cash:</strong> $30,000.</li> <li>' +
                  '<strong>Starting Influence:</strong> 4,000.</li> <li><strong>HEALING IMPLANT (MARK II).</strong>' +
                  '</li> </div><br>',
              );
            }
            text(' ');
            if (s.tutorial === 164) {
              html(
                '<div class="padd70left"> <li><strong>STRENGTH:</strong> 65.</li> <li><strong>STAMINA:</strong>' +
                  ' 65.</li> <li><strong>DEXTERITY:</strong> 50.</li> <li><strong>WILLPOWER:</strong> 90.</li> <li>' +
                  '<strong>INTELLIGENCE:</strong> 90.</li> <li><strong>Ranged combat:</strong> 75.</li> <li><strong>' +
                  'Academics:</strong> 70.</li> <li><strong>Science:</strong> 70.</li> <li><strong>Medicine:</strong>' +
                  ' 40.</li> <li><strong>Manipulate:</strong> 110.</li> <li><strong>CHARISMA:</strong> 75.</li> <li>' +
                  '<strong>Copulation:</strong> 75.</li> <li><strong>Bondage:</strong> 50.</li> <li><strong>' +
                  'Flagellation:</strong> 40.</li> <li><strong>Gambling:</strong> 85.</li> <li><strong>' +
                  'Starting cash:</strong> $1,000,000.</li> <li><strong>Starting Influence:</strong> 20,000.</li>' +
                  ' </div><br>',
              );
            }
            text(' ');
            if (s.tutorial === 166) {
              html(
                '<div class="padd70left"> <li><strong>GrimDark Difficulty.</strong></li> <li><strong>' +
                  'STRENGTH:</strong> 40.</li> <li><strong>STAMINA:</strong> 35.</li> <li><strong>WILLPOWER:</strong>' +
                  ' 25.</li> <li><strong>INTELLIGENCE:</strong> 35.</li> <li><strong>Ranged combat:</strong> 35.</li>' +
                  ' <li><strong>Melee combat:</strong> 30.</li> <li><strong>Manipulate:</strong> 30.</li> <li><strong>' +
                  'CHARISMA:</strong> 30.</li> <li><strong>Knowledge skills:</strong> 10-25.</li> <li><strong>' +
                  'Starting cash:</strong> $200.</li> <li><strong>Starting Influence:</strong> 100.</li> </div><br>',
              );
            }
          });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 170) {
    text(' ');
    if (s.quest_cat <= 2) {
      html(
        ' Caitlin believes she may be able to develop a cure for Fetid Blindess if she can retrieve water samples from the creeks of Hamah Bay. Developing a cure could bring me both prestige and profit, but this would be a dangerous expedition that should only be attempted with a heavily armed party. <br>' +
          '<br>' +
          " Assign Caitlin as a follower and travel to Hamah Bay (from Darkmere Ferry, north of Imogen's Barrow) to start this quest. ",
      );
    }
    text(' ');
    if (s.quest_cat === 3) {
      html(
        ' Caitlin has retrieved a water sample from the brook in Hamay Bay. She needs to follow it upstream and gather a couple of more samples before she deems herself finished. <br>' +
          "<br><strong>Note!</strong> You have to keep Catilin's status as a <strong>slave</strong>" +
          ' to finish this quest! ',
      );
    }
    text(' ');
    if (s.quest_cat === 4) {
      html(
        " Caitlin has gathered all the samples she needs. There's nothing more to do here than to return to Ikaanos and let her examine them. <br>" +
          '<br>' +
          ' I should keep a close watch on her and make sure everything is "properly handled". This will probably take a day or two. ',
      );
    }
    text(' ');
    if (s.quest_cat === 5) {
      text(
        " Caitlin needs to analyze the water samples she retrieved from Hamah Bay to develop a cure for Fetid Blindness. I can visit Kymanto Hall and arrange for her to have access to the syndicate’s laboratories. Once that has been arranged, I'll need to speak with Caitlin and give her permission to perform the analysis. ",
      );
      if (s.disp_kym <= 7) {
        html(
          '<br><br><strong>NOTE!</strong>' +
            ' I need to finish Chapter I in the Kymanto quest line before I can access the laboratory! ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_cat === 6) {
      html(
        ' Caitlin is ready to begin working at the laboratory in Kymanto Hall. I need to clear all her current assignments and then speak to her again and choose the "Laboratory assignment" option to move this forward. <br>' +
          "<br> She'll be completely unavailable for at least three days once she's assigned! ",
      );
    }
    text(' ');
    if (s.quest_cat >= 7 && s.quest_cat <= 9) {
      text(' Caitlin is currently working her ass off at the Laboratory in Kymanto Hall. ');
    }
    text(' ');
    if (s.quest_cat === 10) {
      text(
        ' Caitlin has finished her work at Kymanto Hall. I can check on my slave\'s progress by choosing "Check progress" in her Interaction menu. ',
      );
    }
    text(' ');
    if (s.quest_cat === 11 || s.quest_cat === 12) {
      text(
        ' Caitlin is currently checking some old research at the Academy in Whitehaven. She\'ll be done in a couple of days. I can check my slave\'s outcome by asking about "Academy findings" in her Interaction menu. ',
      );
    }
    text(' ');
    if (s.quest_cat === 13) {
      text(
        ' Caitlin is back, having finished her research at Whitehaven Academy. I can check on my slave\'s progress by selecting "Academy findings?" in her Interaction menu. ',
      );
    }
    text(' ');
    if (s.quest_cat === 14) {
      html(
        ' Access to the Mastersphere is limited to the most elite members of Ikaanian society. You must have reached 4,000 Influence points to advance further in this quest, and pay at least $15,000 to secure passage for Caitlin, along with access to a prized piece of technology like the QVS.  <br>' +
          '<br>',
      );
      if (s.ver >= 10830) {
        text(
          " Unassign Catilin from all her duties (including Follower) and head to Town Hall when you're ready to send the girl off world. ",
        );
      } else {
        text(
          " Make Caitlin your main slave (left slot), unassign her from all duties (including Follower) and head to Town Hall when you're ready to send her off. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_cat >= 15 && s.quest_cat <= 18) {
      text(
        ' Caitlin has been sent off-planet to study her findings at the Mastersphere laboratories. She should be back within a week. ',
      );
    }
    text(' ');
    if (s.quest_cat === 19) {
      text(' Caitlin is back from the Mastersphere! I should inquire about her findings immediately. ');
    }
    text(' ');
    if (s.quest_cat === 20) {
      html(
        ' Caitlin wants to head out to Hamah Bay and do some final field testing before deeming her vaccine efficient.  <br>' +
          '<br>' +
          ' I should take my slave to Hamah Village and safeguard her during the trials (Darkmere &gt; North River Basin &gt; Hamah Bay).  <br>' +
          '<br> She must be assigned as a follower! ',
      );
    }
    text(' ');
    if (s.quest_cat === 21) {
      html(
        ' Caitlin’s treatment for Fetid Blindness has been a success.  <br><br>' +
          ' She suggests making an announcement at the Whitehaven Academy, as well as arranging for the academy to take over manufacture and distribution of the cure, since the disease is much too widespread for you and her to eradicate it working alone. Travel to Whitehaven Academy – with Caitlin as ',
      );
      if (s.ver >= 10830) {
        html('<strong>your follower</strong>');
      } else {
        html('<strong>your main (left slot)</strong> follower');
      }
      text(' to announce the cure! ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 171) {
    html(
      '<div id="wrapper2"> <center><h3>BUSINESS DISRUPTIONS</h3></center> <hr>' +
        ' The Dockyard Punks are negatively affecting your business due to their strong presence in The Docks District. Either pay them off, lower their numbers to 9 or less, or completely wipe them out to get rid of this effect.  <br>' +
        '<br> The Dockyard Punks can be found as an enemy icon in <strong>The Docks district</strong>. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 172) {
    text(' ');
    if (s.girldo === 99) {
      text(
        ' However, after getting her first bearings and placing her meager belongings in the guest room, the nervous-looking woman steps up to you and says: ',
      );
    } else {
      text(
        " The nervous-looking woman, who's still settling in after being brought to her new household, immediately stops what she's doing and speaks out in a timid, yet determined voice: ",
      );
    }
    html(
      '<br><br><em>' +
        ' “Master, I have been speaking with the slavekeeper and it’s clear that you come from a family with a background in bending slave-girls to your will, and I respect that. I also understand that you expect your servants to grant you sexual favors – and I respect that, as well. <br>' +
        '<br>' +
        ' “I have no doubt that you could make me docile and obedient and hungry for your cock in a matter of weeks, if you choose – only I beg you not to. My work is as important to me as yours is to you, and I know if you make me your puppet, I know that I will never see it through. <br>' +
        '<br>' +
        ' “Therefore, I pledge myself to you completely: I will be your maid, I will scrub your floors, I will go willingly to your bed and make every part of myself available to you. I don’t have very much experience with men, but I promise that I will work hard and learn how to make you happy. <br>' +
        '<br>' +
        ' “Also, I am a skilled medic. If you provide me with some supplies and equipment, I can heal you, should the need arise, and I can help keep the other girls healthy as well. <br>' +
        '<br>' +
        ' “Only, please, please don’t break me, Master. My body and my labor I give to you for any purpose that brings you pleasure or profit, beginning right now, if only you will please not corrupt my mind.” </em>' +
        "<br><br><br><center><strong>Insight reached!</strong><br> <em>As long as Caitlin's <strong>" +
        'Corruption</strong> remains below 10, her <strong>Happiness</strong> above 20 and her <strong>' +
        "Anger</strong> below 2, you'll get large <strong>Chance boost</strong>" +
        ' when casually asking for sex from Caitlin.</em> </center><br>',
    );
    delete s.catfirst;
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 173) {
    text(' ');
    if (s.quest_reb === 1) {
      html(
        ' Rebecca has told me about the hidden glade where her raider buddies used to hang out – and the gold that lies buried there. <br>' +
          '<br>' +
          " I should assign her as a follower and head to the North River Basin (Imogen's Barrow&gt;Preacher's Pond&gt;Darkmere Ferry) and make my way up to Bela's Marsh after landing at Hamah Bay.  ",
      );
    }
    text(' ');
    if (s.quest_reb === 2) {
      html(
        " I've reached the glade. It's still held by a couple of Rebecca's old raider buddies.  <br><br>" +
          " Unfortunately, the gang's supplies have been stolen by another gang of bandits situated in a woodland fortress not far from their own camp. Clearing that stronghold would probably give me a good chunk of cash, as well as Rebecca's deepest respect.  ",
      );
    }
    text(' ');
    if (s.quest_reb === 3) {
      text(' The war is on! Now we just need to finish off that raider captain. ');
    }
    text(' ');
    if (s.quest_reb === 4) {
      text(" We've taken the raider's woodland fortress. It's time to loot it. ");
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 176) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- COMBAT ASSIGNMENT - </h3></center><hr>' +
          ' Assigning Domestic Servants to your combat group is currently WIP!  <br><br>' +
          ' The 0.8.1.1 partial combat revamp update will merge the current mercenary framework with the new servant system and allow all followers to join you on your adventures. ',
      );
      s.tutorial = 0;
    });
  }
  text(' ');
  if (s.tutorial === 177) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- STILL ON THE LUBE - </h3></center><hr>' +
          ' Your wife is currently taking TotaLube pills. She cannot become pregnant as long as the TotaLube option is enabled in the House Rules section. ',
      );
      s.tutorial = 0;
    });
  }
  text(' ');
  if (s.tutorial === 179) {
    text(' ');
    if (s.quest_lovi <= 9) {
      html(
        ' Lovisa has agreed to show me her old childhood home, which has apparently also been used as an apartment to house Lovisa and her twin sister Tori during their adventures in Ikaanos together with Mr. Robert. <br>' +
          '<br>' +
          ' Assign Lovisa as a follower and take her to The Docks district (Erenor projects) to start this quest. ',
      );
      if (s.quest_tori >= 12) {
        text('The girl wants to do this trip without her parents.');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_lovi >= 10 && s.quest_lovi <= 15) {
      text(
        " I have acquired a grid key, or a Universal Serial Bus, from Lovisa's father's computer repair dungeon. It can be used to decrypt valuable information found on The Grid.  ",
      );
    }
    text(' ');
    s.tutorial = 0;
    text(' ');
  }
  text(' ');
  if (s.tutorial === 181) {
    html(
      '<div id="wrapper2"> <center><h3>THE YEAR OF STEEL</h3></center> <hr>' +
        ' The Year of Steel refers to 2484, when Westside Assembly Plant and the smaller Tarinoka Assembly Plant changed their production focus into reverse-engineering artillery and manufacturing large-caliber shells, combat armor and assault rifles. Most schematics were ancient to suit the primitive production methods used in Ikaanos during the 25th century.  <br>' +
        '<br>' +
        ' A big portion of weapons produced that year worked remarkably well, however, with the 1942M2 105mm Howitzer standing out as the most formidable addition to the republic army during the war. The howitzer was a reputable piece of tech that many said helped the republic avoid a disastrous defeat after the disease-ridden months of 2487, which wiped out much of the Space Marine elite fighting on the Ikaanian side.   </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 182) {
    text(' ');
    if (s.enstart === 2) {
      text('I should check my mailbox. A strange-looking messenger just dropped a letter there.');
    }
    text(' ');
    if (s.enstart === 3) {
      text("I've received a letter from my uncle, Adam ");
      show(s.pcLastName, '$pcLastName');
      html(
        ". I've not seen him in decades! He shared some interesting information, however. <br><br>" +
          'I should head to Town Hall and check the archives there.',
      );
    }
    text(' ');
    if (s.enstart === 4) {
      html(
        " Ah! The Crow's End battle! My father had an old wine cellar nearby, and he told me how he was there on the day the fight happened. <br>" +
          '<br>' +
          " Maybe he's referring to that underground room? Didn’t know he kept it all these years. I visited it when I was a child so it should be easy to find. ",
      );
    }
    text(' ');
    s.tutorial = 0;
    text(' ');
  }
  text(' ');
  if (s.tutorial === 183) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- OLD AMERICA CELEBRATION DISRUPTED -</h3></center><hr>' +
          " On July 4th, the Americana Society of Crow's End arranged a celebration to honor the 1776 independence of the Old United States, a republic that existed before the Canadian-US-Mexico union we now know as United America.  <br>" +
          '<br>' +
          ' Shortly after 6 p.m, a group belonging to the Volkmar Purist association decided to interrupt the festivities, which became the climax of a year-long altercation between the two factions, leaving over twenty men and women wounded.   <br>' +
          '<br>' +
          ' A reinforced Skyguard patrol successfully dispersed the crowd and apprehended three men and one woman who were deemed to be the top instigators – all associated with the Volkmar Purist group. ',
      );
      if (s.enstart === 3) {
        html('<br><br><strong>Journal updated!</strong> ');
        s.enstart = 4;
        text(' ');
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 184) {
    text(' ');
    if (s.quest_black === 1) {
      html(
        'I need to investigate where The Republic Marine Corps might be holding the family of Connor XXX . <br>' +
          '<br><strong>This quest is still WIP!</strong> ',
      );
    }
    text(' ');
    s.tutorial = 0;
    text(' ');
  }
  text(' ');
  if (s.tutorial === 185) {
    text(' ');
    if (s.quest_amel === 2) {
      html(
        "Assign Amelia as a follower and go to Darkmere Ferry (Imogen's Barrow&gt;Preacher's Pond&gt;Darkmere) and travel to Ashbury Estates from there.  <br>" +
          '<br> Ashbury Estates lies in the North River Basin.',
      );
    }
    text(' ');
    if (s.quest_amel === 3) {
      text(
        "I've reached Ashbury Estates and can freely explore the premises. I need to have Amelia assigned as a follower/guide while doing so. This place is like a jungle!",
      );
    }
    text(' ');
    if (s.quest_amel === 4) {
      html(
        'Mr. Di Silvio was quite the scientist, judging from his journals. He performed his experiments in a place where his ancestors lie buried. <br>' +
          "<br> Looks like I'll probably need a key to enter it. <br><br>" +
          ' I should take an extra look around and see if Amelia might remember some additional details. ',
      );
    }
    text(' ');
    if (s.quest_amel === 5) {
      html(
        "Oh, great. Someone's already taken the key and Mr. Di Silvio's gold. <br><br>" +
          ' What a failure. We might as well return to Ikaanos. ',
      );
    }
    text(' ');
    if (s.quest_amel === 6) {
      text('So, this mansion has been the milk-cow of a local raider gang. Maybe they know where the key is?');
    }
    text(' ');
    if (s.quest_amel === 7) {
      text('I got the key. I should have access to the mausoleum now.');
    }
    text(' ');
    s.tutorial = 0;
    text(' ');
  }
  text(' ');
  if (s.tutorial >= 186 && s.tutorial <= 205) {
    text(' ');
    if (s.tutorial === 186 && s.nsfw === undefined) {
      text(' ');
      image(s.imgpath + 'qpics/ameliapaper.jpg');
      text(' ');
    }
    text(' ');
    s.tutorial = 0;
    text('  ');
  }
  text(' ');
  if (s.tutorial === 206) {
    el('div', { id: 'wrapper2' }, () => {
      if (t.reso !== true) {
        html(
          '<center><h2>- CRAFTING -</h2></center><div class="tex6px"><hr></div>' +
            ' Masters of Raana features an advanced crafting system that can be used to create almost all available items in the game. <br>' +
            '<br><strong>SKILL: BLACKSMITHING</strong><br>' +
            ' Blacksmithing is the art of crafting weapons, advanced armor and other iron hardware.  <br><br>' +
            '<strong>SKILL: ARTISAN</strong><br>' +
            ' "Artisan" often acts as a support skill to Blacksmithing while doing advanced weaponry. Pure Artisan craftmanship include jewelry, clothes and other items that are unrelated to medical or blacksmithing crafting sessions. <br>' +
            '<br><strong>SKILL: MEDICINE</strong><br>' +
            " In addition to being a field-skill while healing your followers, Medicine's main use is as a crafting skill when assembling Tendstims and Doctor's kits. Those schematics also rely heavily on your Science skill.  <br>" +
            '<br><br><center><div class="tex17px"><strong>SCHEMATICS</strong></div></center><div class="tex6px">' +
            '<hr></div>' +
            ' You need a schematic to craft a specific item. These schematics can be obtained either through quests and purchases, or by reaching a combination of skill values. <br>' +
            '<br> Some schematics also require a specific crafting station installed.  <br><br><strong>' +
            'AMMUNITION</strong><br><li> <strong>Blacksmithing:</strong> 20+</li><li> <strong>Resources:</strong>' +
            ' Varies</li><li> <strong>Crafting station:</strong> Smithery</li><br><strong>WHIPPING CANE</strong>' +
            '<br><li> <strong>Artisan:</strong> 10+</li><li> <strong>Resources:</strong> 1 wood, 1 leather</li>' +
            '<li> <strong>Crafting station:</strong> None</li><br><strong>COMBAT KNIFE</strong><br><li> <strong>' +
            'Blacksmithing:</strong> 10+</li><li> <strong>Resources:</strong> 1 wood, 2 steel</li><li> <strong>' +
            'Crafting station:</strong> None</li><br><strong>COMBAT STAFF</strong><br><li> <strong>' +
            'Artisan:</strong> 10+</li><li> <strong>Resources:</strong> 1 wood, 1 leather</li><li> <strong>' +
            'Crafting station:</strong> None</li><br><strong>SPEAR</strong><br><li> <strong>' +
            'Blacksmithing:</strong> 20+</li><li> <strong>Resources:</strong> 3 wood, 1 steel</li><li> <strong>' +
            'Crafting station:</strong> None</li><br><strong>SWORD</strong><br><li> <strong>' +
            'Blacksmithing:</strong> 25+</li><li> <strong>Artisan:</strong> 15+</li><li> <strong>' +
            'Resources:</strong> 1 wood, 5 steel</li><li> <strong>Crafting station:</strong> Smithery</li><br>' +
            '<strong>CROSSBOW</strong><br><li> <strong>Blacksmithing:</strong> 25+</li><li> <strong>' +
            'Resources:</strong> 2 wood, 3 steel</li><li> <strong>Crafting station:</strong> Smithery</li><br>' +
            '<strong>PISTOL</strong><br><li> <strong>Blacksmithing:</strong> 30+</li><li> <strong>' +
            'Science:</strong> 20+</li><li> <strong>Resources:</strong> 4 steel, 5 fasteners</li><li> <strong>' +
            'Crafting station:</strong> Smithery</li><br><strong>PIPE GUN</strong><br><li> <strong>' +
            'Blacksmithing:</strong> 25+</li><li> <strong>Resources:</strong> 5 steel, 9 fasteners</li><li>' +
            ' <strong>Crafting station:</strong> Smithery</li><br><strong>30-06 RIFLE</strong><br><li> <strong>' +
            'Blacksmithing:</strong> 40+</li><li> <strong>Artisan:</strong> 20+</li><li> <strong>' +
            'Science:</strong> 20+</li><li> <strong>Resources:</strong> 6 steel, 2 wood, 6 fasteners</li><li>' +
            ' <strong>Crafting station:</strong> Smithery</li><br><strong>SHOTGUN</strong><br><li> <strong>' +
            'Blacksmithing:</strong> 40+</li><li> <strong>Artisan:</strong> 15+</li><li> <strong>' +
            'Science:</strong> 20+</li><li> <strong>Resources:</strong> 5 steel, 2 wood, 5 fasteners</li><li>' +
            ' <strong>Crafting station:</strong> Smithery</li><br><strong>AUTOMATIC RIFLE</strong><br><li>' +
            ' <strong>Blacksmithing:</strong> 60+</li><li> <strong>Artisan:</strong> 30+</li><li> <strong>' +
            'Ranged weapon skill:</strong> 35+</li><li> <strong>Resources:</strong>' +
            ' 6 steel, 1 durasteel, 6 fasteners</li><li> <strong>Crafting station:</strong> Smithery</li><br>' +
            '<strong>COILGUN</strong><br><li> <strong>Blacksmithing:</strong> 70+</li><li> <strong>' +
            'Artisan:</strong> 30+</li><li> <strong>Ranged weapon skill:</strong> 35+</li><li> <strong>' +
            'Science:</strong> 35+ </li><li> <strong>Resources:</strong>' +
            ' 9 steel, 1 power core, 4 durasteel, 8 fasteners</li><li> <strong>Crafting station:</strong>' +
            ' Smithery</li><br><strong>PLASMA RIFLE</strong><br><li> <strong>Blacksmithing:</strong> 75+</li><li>' +
            ' <strong>Artisan:</strong> 30+</li><li> <strong>Ranged weapon skill:</strong> 35+</li><li> <strong>' +
            'Science:</strong> 75+ </li><li> <strong>Resources:</strong>' +
            ' 6 steel, 5 durasteel, 1 power core, 8 fasteners</li><li> <strong>Crafting station:</strong>' +
            ' Smithery and Laboratory</li><br><strong>POWER KATANA</strong><br><li> <strong>' +
            'Blacksmithing:</strong> 85+</li><li> <strong>Artisan:</strong> 40+</li><li> <strong>' +
            'Science:</strong> 50+</li><li> <strong>Resources:</strong>' +
            ' 2 steel, 2 durasteel, 2 fasteners, 1 energy cell</li><li> <strong>Crafting station:</strong>' +
            ' Smithery</li><br><strong>GREAT SWORD</strong><br><li> <strong>Blacksmithing:</strong> 85+</li><li>' +
            ' <strong>Artisan:</strong> 30+</li><li> <strong>Resources:</strong>' +
            ' 2 steel, 8 durasteel, 2 fasteners</li><li> <strong>Crafting station:</strong> Smithery</li><br>' +
            '<strong>TENDSTIM</strong><br><li> <strong>Medicine:</strong> 30+</li><li> <strong>Science:</strong>' +
            ' 50+</li><li> <strong>Artisan:</strong> 30+</li><li> <strong>Resources:</strong>' +
            ' 1 nanite, 1 injector, 1 fastener</li><li> <strong>Crafting station:</strong> Laboratory</li><br>' +
            "<strong>DOCTOR'S KIT</strong><br><li> <strong>Medicine:</strong> 60+</li><li> <strong>" +
            'Science:</strong> 50+</li><li> <strong>Artisan:</strong> 30+</li><li> <strong>Resources:</strong>' +
            ' 2 nanites, 2 tendstims, 3 fasteners, 2 steel</li><li> <strong>Crafting station:</strong>' +
            ' Laboratory</li><br><strong>INJECTOR</strong><br><li> <strong>Science:</strong> 25+</li><li>' +
            ' <strong>Artisan:</strong> 25+</li><li> <strong>Resources:</strong> 2 scrap metal, 1 fastener</li>' +
            '<li> <strong>Crafting station:</strong> None</li><br><strong>POWER CORE</strong><br><li> <strong>' +
            'Science:</strong> 50+</li><li> <strong>Artisan:</strong> 40+</li><li> <strong>Resources:</strong>' +
            ' 2 energy cells, 3 fasteners, 1 durasteel</li><li> <strong>Crafting station:</strong>' +
            ' Laboratory</li><br><strong>PADDED ARMOR</strong><br><li> <strong>Artisan:</strong> 20+</li><li>' +
            ' <strong>Resources:</strong> 6 textiles, 5 fasteners</li><li> <strong>Crafting station:</strong>' +
            ' None</li><li> <strong>Repair:</strong> Artisan: 20+ </li><br><strong>LEATHER ARMOR</strong><br><li>' +
            ' <strong>Artisan:</strong> 35+</li><li> <strong>Resources:</strong> 9 leather, 7 fasteners </li><li>' +
            ' <strong>Crafting station:</strong> None</li><li> <strong>Repair:</strong> Artisan: 20+ </li><br>' +
            '<strong>HEAVY LEATHER ARMOR</strong><br><li> <strong>Artisan:</strong> 40+</li><li> <strong>' +
            'Blacksmithing:</strong> 25+</li><li> <strong>Resources:</strong>' +
            ' 12 leather, 2 steel, 9 fasteners</li><li> <strong>Crafting station:</strong> None</li><li> <strong>' +
            'Repair:</strong> Artisan: 20+ </li><br><strong>COMBAT ARMOR</strong><br><li> <strong>' +
            'Artisan:</strong> 50+</li><li> <strong>Blacksmithing:</strong> 60+</li><li> <strong>' +
            'Resources:</strong> 5 textiles, 8 steel, 15 fasteners</li><li> <strong>Crafting station:</strong>' +
            ' Smithery</li><li> <strong>Repair:</strong> Artisan: 20+, Blacksmithing: 50+, Smithery</li><br>' +
            '<strong>DURAPLATE ARMOR</strong><br><li> <strong>Science:</strong> 40+</li><li> <strong>' +
            'Artisan:</strong> 50+</li><li> <strong>Blacksmithing:</strong> 85+</li><li> <strong>' +
            'Resources:</strong> 6 textiles, 5 steel, 9 durasteel, 15 fasteners</li><li> <strong>' +
            'Crafting station:</strong> Smithery, Laboratory</li><li> <strong>Repair:</strong>' +
            ' Artisan: 20+, Blacksmithing: 85+, Smithery</li><br><strong>W.E.G.A. ARMOR</strong><br>' +
            ' WEGA armors cannot be crafted or assembled due to their high-tech living membrane protective features, which have yet to be reverse-engineered by the scientists of Ikaanos. <li>' +
            ' <strong>Repair:</strong> Science: 50+, 300 nanites, 2 durasteel</li><br><strong>' +
            'H.U.L.C. ARMOR</strong><br><li> <strong>Science:</strong> 80+</li><li> <strong>Artisan:</strong>' +
            ' 50+</li><li> <strong>Resources:</strong> 15 HULC parts, 5 power cores</li><li> <strong>' +
            'Crafting station:</strong> - </li><li> <strong>Repair:</strong>' +
            ' Artisan: 20+, Science: 80+, 1 HULC part</li><br><strong>TRAINING HARNESS</strong><br><li> <strong>' +
            'Artisan:</strong> 35+</li><li> <strong>Resources:</strong> 2 leather, 8 fasteners</li><li> <strong>' +
            'Crafting station:</strong> None</li><br><strong>COMMON NECKLACE</strong><br><li> <strong>' +
            'Artisan:</strong> 45+</li><li> <strong>Resources:</strong> 1 leather, 1 steel</li><li> <strong>' +
            'Crafting station:</strong> None</li><br><strong>GOLD NECKLACE</strong><br><li> <strong>' +
            'Artisan:</strong> 80+</li><li> <strong>Resources:</strong> 1 gold</li><li> <strong>' +
            'Crafting station:</strong> Smithery</li><br><strong>DIAMOND NECKLACE</strong><br><li> <strong>' +
            'Artisan:</strong> 85+</li><li> <strong>Resources:</strong> 1 gold, 1 diamond</li><li> <strong>' +
            'Crafting station:</strong> Smithery</li><br><strong>EMBRYL NECKLACE</strong><br><li> <strong>' +
            'Artisan:</strong> 90+</li><li> <strong>Resources:</strong> 1 gold, 1 embryl stone</li><li> <strong>' +
            'Crafting station:</strong> Smithery</li><br><strong>EMBRYL BUTT PLUG</strong><br><li> <strong>' +
            'Artisan:</strong> 75+</li><li> <strong>Resources:</strong> 3 embryl stones, 3 fasteners</li><li>' +
            ' <strong>Crafting station:</strong> Smithery</li><br><br><center><div class="tex17px"><strong>' +
            'PROJECTS</strong></div></center><div class="tex6px"><hr></div>' +
            ' You can have a maximum of three projects at the same time. This enables you to work on long-term projects while simultaneously crafting smaller items. <br>' +
            '<br> A project cannot be cancelled once it has been started. <br><br><center><div class="tex17px">' +
            '<strong>AMMO CRAFTING</strong></div></center><div class="tex6px"><hr></div>' +
            ' Crafting cartridge-based ammunition requires a Smithery module. Ammo <strong>' +
            'never takes up a project slot</strong>' +
            ', however, and can be crafted in batches of x10, x50, x100 or x250 units per action. <br><br>' +
            " You'll gain access to all cartridge-based ammunition schematics when your Blacksmithing reaches 20+. <br>" +
            '<br>' +
            " Crafting energy cells is too advanced for the artisans of Ikaanos. Humans on Raana instead rely on the old Earth stock that's frequently delivered from The Mastersphere to various certified vendors on Emerald Island. <br>" +
            '<br><center><div class="tex17px"><strong>RAISING CRAFTING SKILLS</strong></div></center>' +
            '<div class="tex6px"><hr></div>' +
            " The best way to increase a crafting skill is simply by using it. Every time you finish an item, there's a small improvement chance that's higher if your skill is low and lower after reaching Blacksmith/Artisan 60+. Certain high-tier weapons, armor or equipment may further affect the skill improvement chance based on the item's complexity. <br>" +
            '<br>',
        );
      }
      text('  ');
      if (t.reso === true) {
        html('<center><h3>- EXTRACTING RESOURCES -</h3></center>');
      } else {
        html('<center><div class="tex17px"><strong>EXTRACTING RESOURCES</strong></div></center>');
      }
      html(
        '<div class="tex6px"><hr></div><br>' +
          ' Crafting stations can be purchased at Manage House &gt; Modules. <br><br><strong>' +
          'PREPARE MEAT</strong><br><li><strong>Time:</strong> 12 min/action. </li><li><strong>Yield:</strong>' +
          ' 10 raw meat &gt; 20 food rations. </li><li><strong>Cost:</strong> 1 Stamina point. </li><li>' +
          '<strong>Skill:</strong> Survival 20+. </li><br><strong>PREPARE SKINS</strong><br><li><strong>' +
          'Time:</strong> 12 min/action. </li><li><strong>Yield:</strong> 2 skins &gt; 2 leather sheets. </li>' +
          '<li><strong>Cost:</strong> 2 Stamina points. </li><li><strong>Skill:</strong> Survival 35+.</li><br>' +
          '<strong>CLOTH REFINEMENT</strong><br><li><strong>Time:</strong> 12 min/action. </li><li><strong>' +
          'Yield:</strong> 5 cloth &gt; 1 textile. </li><li><strong>Cost:</strong> 1 Stamina point. </li><li>' +
          '<strong>Skill:</strong> Artisan 25+.</li><li><strong>Crafting station:</strong> Loom. </li><br>' +
          '<strong>SCRAP METAL REFINEMENT</strong><br><li><strong>Time:</strong> 12 min/action. </li><li>' +
          '<strong>Yield:</strong> 5 scrap metal &gt; 1 steel. </li><li><strong>Cost:</strong>' +
          ' 3 Stamina points. </li><li><strong>Skill:</strong> Blacksmithing 30+.</li><li><strong>' +
          'Crafting station:</strong> Smithery. </li><br><strong>SCRAP C-BOARDS</strong><br><li><strong>' +
          'Time:</strong> 18 min/action. </li><li><strong>Yield:</strong> 10 c-boards &gt; 1 gold. </li><li>' +
          '<strong>Cost:</strong> 2 Stamina points. </li><li><strong>Skill:</strong> Science 35+.</li><li>' +
          '<strong>Crafting station:</strong> Smithery. </li><br><strong>SCRAP MERCHANDISE</strong><br><li>' +
          '<strong>Time:</strong> 12 min/action. </li><li><strong>Yield:</strong>' +
          ' 2 merchandise &gt; random yield. </li><li><strong>Cost:</strong> 1 Stamina point. </li><li><strong>' +
          'Skill:</strong> None. </li><br><strong>REFINE GOLD ORE</strong><br><li><strong>Time:</strong>' +
          ' 12 min/action. </li><li><strong>Yield:</strong> 10 gold ore &gt; 1 gold. </li><li><strong>' +
          'Cost:</strong> 1 Stamina point. </li><li><strong>Skill:</strong>' +
          ' Blacksmithing 25+, Artisan 25+. </li><li><strong>Crafting station:</strong> Smithery. </li><br>' +
          '<strong>REFINE SILVER ORE</strong><br><li><strong>Time:</strong> 12 min/action. </li><li><strong>' +
          'Yield:</strong> 10 silver ore &gt; 1 silver. </li><li><strong>Cost:</strong> 1 Stamina point. </li>' +
          '<li><strong>Skill:</strong> Blacksmithing 20+, Artisan 20+. </li><li><strong>' +
          'Crafting station:</strong> Smithery. </li><br>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 207) {
    el('div', { id: 'wrapper2' }, () => {
      el('center', {}, () => {
        el('h3', {}, () => {
          text('- ');
          if (s.activeissid === 1) {
            text('LAIKA');
            t.traitbond = true;
            t.traitkid = true;
            text(' ');
            t.traitwarrior = true;
            text(' ');
          }
          text(' ');
          if (s.activeissid === 2) {
            text('LODEN');
            t.traitbond = true;
            t.traitkid = true;
            t.traitinno = true;
            t.traitbrawler = true;
            text(' ');
          }
          text(' ');
          if (s.activeissid === 4) {
            text('ARMAND');
            t.traitbus = true;
            t.traitcor = true;
          }
          text(' ');
          if (s.activeissid === 3) {
            text('LOREN');
            t.traitwarrior = true;
            text(' ');
          }
          text(' ');
          if (s.activeissid === 5) {
            text('ENYA');
            t.cloth = true;
          }
          text(' ');
          if (s.activeissid === 6) {
            text('BLACK GUARD');
            t.cloth = true;
            t.traitammo = true;
            t.trainer = true;
            t.traitwarrior = true;
            text(' ');
          }
          text(' ');
          if (s.activeissid === 7) {
            text('PEASANT');
            t.traitgood = true;
            t.traitsimple = true;
            t.traitinno = true;
            t.traitfamine = true;
          }
          text(' ');
          if (s.activeissid === 8) {
            text('SPACE MARINE');
            t.cloth = true;
            t.traitammo = true;
            t.traitjungle = true;
          }
          text(' ');
          if (s.activeissid === 9) {
            text('ANSEL MOTTE');
            t.cloth = true;
            t.traitcorrupted = true;
            t.traitbond = true;
            t.traitem = true;
          }
          text(' ');
          if (s.activeissid === 10) {
            text('AYDEN');
            t.traitclass = true;
            t.traitammo = true;
            t.traitnotouch = true;
            t.traitmil = true;
            t.traithero = true;
            t.traitwarrior = true;
            text(' ');
          }
          text(' ');
          if (s.activeissid === 11) {
            text('ADRIENNE KELLER');
            t.traitbond = true;
            t.traitmich = true;
            t.traitschool = true;
            t.traitnocom = true;
          }
          text(' ');
          if (s.activeissid === 12) {
            text('Mr. DOYLE');
            t.traitage = true;
            text(' ');
            t.traitbrawler = true;
            text(' ');
          }
          text(' ');
          if (s.activeissid === 13) {
            text('BUD WALTON');
            t.traitammo = true;
            t.cloth = true;
            t.traitatt = true;
          }
          text(' ');
          if (s.activeissid === 14) {
            text('RIFLE SAVANT');
            t.traitbond = true;
            t.traitkind = true;
            text('  ');
            t.traitmental = true;
            t.traitinno = true;
            text(' ');
          }
          text(' ');
          if (s.activeissid === 15) {
            text('AIKO HAYASHI');
            t.cloth = true;
            t.traitinno = true;
          }
          text(' ');
          if (s.activeissid === 16) {
            text('DEXTER COLT');
            t.cloth = true;
            text(' ');
            t.traitcrack = true;
            text(' ');
          }
          text(' ');
          if (s.activeissid === 17) {
            text('FELIX DONNERSCHLAG');
            t.traitammo = true;
            t.traitclass = true;
            text(' ');
            t.traithero = true;
            text(' ');
          }
          text(' -');
        });
      });
      html('<div class="tex6px"><hr></div>');
      if (t.age >= 55) {
        t.traitage = true;
      }
      if (t.dex <= 9 || t.str <= 9) {
        t.traitcrip = true;
      }
      if (s.activeissid === 1) {
        text('A fearless girl from the tribal kingdoms between Ikaanos and New Eden.');
      }
      text(' ');
      if (s.activeissid === 2) {
        text('An uncertain boy with a big heart. Comes from the tribal kingdoms between Ikaanos and New Eden.');
      }
      text(' ');
      if (s.activeissid === 4) {
        text('A cigar-loving gentleman from Emerald Island. Likes it better at home. ');
      }
      text(' ');
      if (s.activeissid === 3) {
        text('A fearless woman who appreciates a dirty joke. A good marksman and a great hunter. ');
      }
      text(' ');
      if (s.activeissid === 5) {
        text('A pixie-like girl with an attitude (and a sword) that could kill an entire crew of raiders.');
      }
      text(' ');
      if (s.activeissid === 6) {
        text('A troubled elite warrior that has seen more of Raana than most mortal men.');
      }
      text(' ');
      if (s.activeissid === 7) {
        text("A down-to-earth grunt who's used to hard labor and long walks through desolated areas.");
      }
      text(' ');
      if (s.activeissid === 8) {
        text('A fearless elite warrior with good survival skills and a knack for killing raiders.');
      }
      text(' ');
      if (s.activeissid === 9) {
        text("An old Redhavenite with a troubled past. Never says no to anything that's fun.");
      }
      text(' ');
      if (s.activeissid === 10) {
        text(
          'The very definition of an elite-soldier. Dressed in a $250,000 extra light-weight pre-severance DuraSteel armor.',
        );
      }
      text(' ');
      if (s.activeissid === 11) {
        text(
          'A typical upper-class teenage girl that doesn’t start with any specific skills or noticeable attributes other than being cute.',
        );
      }
      text(' ');
      if (s.activeissid === 12) {
        text(
          'Your typical "know-it-all" guy who has mastered the feat of being both lazy and efficient at the same time.',
        );
      }
      text(' ');
      if (s.activeissid === 13) {
        html(
          'A dude whose confidence is unmatched even by the most successful Emerald City entrepreneur.  <br>' + '<br>',
        );
        if (s.budman <= 0) {
          el('div', { class: 'red' }, () => {
            text(
              "Bud is very unpleased with the lack of attention you've been giving him lately! He's currently receiving a -10 hit chance penalty during combat encounters. (",
            );
            show(s.budman, '$budman');
            text('/10)');
          });
          html('<br><br><strong>Bud:</strong> <em>Not cool man. I thought we were bros!</em> ');
        }
        text(' ');
        if (s.budman === 1) {
          el('div', { class: 'red' }, () => {
            text('Bud is not happy! He desperately wants you to spend more time with him. (');
            show(s.budman, '$budman');
            text('/10)');
          });
          html('<br><br><strong>Bud:</strong> <em>Hey my man, bros above hoes, right? Prove it.</em> ');
        }
        text(' ');
        if (s.budman === 2) {
          text("Bud is beginning to take notice that you're ignoring him. (");
          show(s.budman, '$budman');
          html('/10) <br><br><strong>Bud:</strong> <em>I think we need to hang out, man.</em> ');
        }
        text(' ');
        if (s.budman >= 3 && s.budman <= 8) {
          text("Bud is relatively satisfied with the amount of attention he's receiving. (");
          show(s.budman, '$budman');
          html('/10) <br><br><strong>Bud:</strong> ');
          el('em', {}, () => {
            show(s.pcFirstName, '$pcFirstName');
            text(", my man! What's up, bro?");
          });
          text(' ');
        }
        text(' ');
        if (s.budman >= 9) {
          el('div', { class: 'green' }, () => {
            text(
              "Bud is very pleased with all the attention he's getting. He currently receives a +5 hit chance during all combat encounters. (",
            );
            show(s.budman, '$budman');
            text('/10)');
          });
          html('<br><br><strong>Bud:</strong> ');
          el('em', {}, () => {
            show(s.pcFirstName, '$pcFirstName');
            text(", you're my number one brother. Just so you know. Hey. Yo. Party over at my place tonight?");
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.activeissid === 14) {
        text(
          'A kind man whose intelligence is that of a 10-year-old boy. Has an extraordinary aim that matches the skill of a veteran sharpshooter from the republic army.',
        );
      }
      text(' ');
      if (s.activeissid === 15) {
        text('A feeble-looking girl with a surprisingly strong bite.');
      }
      text(' ');
      if (s.activeissid === 16) {
        text(
          'A weary-looking Private Investigator who spends most of his time doing odd-jobs and drinking high-quality gin on his porch.',
        );
      }
      text(' ');
      if (s.activeissid === 17) {
        text(
          "A hero from The Border Wars – Felix Donnerschlag is the very essence of a successful (and surprisingly un-scarred) mercenary. He's also known for being somewhat of a diva.",
        );
      }
      html('<br><br>');
      if (t.traitcrip === true) {
        html('<div class="red">CRIPPLED!</div> - This NPC has sustained severe injuries! ');
        if (t.sex === 0) {
          text('He');
        } else {
          text('She');
        }
        text(
          ' receives a -50 hit chance in all combat encounters until both STRENGTH and DEXTERITY have risen to stable levels (10+) again. ',
        );
        show(t.name, '_name');
        text(' will recover naturally if you unassign ');
        if (t.sex === 0) {
          text('him');
        } else {
          text('her');
        }
        html(' from your household. <br><br>');
      }
      html(' <strong>TRAITS</strong><br>');
      if (t.traitammo === true) {
        html(
          '<strong>Ammo pack</strong>' +
            " – This NPC provides his own ammo and doesn’t deplete the MC's stash during combat encounters. <br>",
        );
      }
      text(' ');
      if (t.traitatt === true) {
        html(
          '<strong>Attention whore</strong>' +
            ' – This NPC receives large Happiness and Affection drops if you fail to provide him with enough attention (Spending time together). <br>',
        );
      }
      text(' ');
      if (t.traitnocom === true) {
        html(
          '<strong>Feeble</strong>' +
            " – Raising this NPC's combat and physical skills will be much harder than normal. <br>",
        );
      }
      text(' ');
      if (t.traitbond === true) {
        html(
          '<strong>Bonds of trust</strong>' +
            " – You'll not receive any negative effects from this NPC if you fail to pay his or her daily salary.<br>",
        );
      }
      text(' ');
      if (t.traitbrawler === true) {
        html(
          '<strong>Brawler</strong>' +
            ' – This NPC deals an additional +5 damage when he or she is involved in melee combat.<br>',
        );
      }
      text(' ');
      if (t.traitinno === true) {
        html('<strong>Innocent</strong> – This NPC increases his or her Corruption much slower than others.<br>');
      }
      text(' ');
      if (t.traitgood === true) {
        html(
          '<strong>Confident</strong>' +
            ' – This NPC demands a higher salary if his Ranged or Melee skill increases by a noticeable amount.<br>',
        );
      }
      text(' ');
      if (t.traitmich === true) {
        html(
          "<strong>Michelle's friend</strong>" +
            ' – This NPC will be tremendously saddened if you sell or release Michelle from your household.<br>',
        );
      }
      text(' ');
      if (t.traitschool === true) {
        html(
          '<strong>Good student</strong>' +
            ' – This NPC raises his or her Education and Intelligence faster than average if assigned as a student. <br>',
        );
      }
      text(' ');
      if (t.traitcorrupted === true) {
        html(
          '<strong>Corrupted</strong>' +
            ' – This NPC can be easily controlled with sex. Having an active floor-crawler will make him cut his salary by 50%.<br>',
        );
      }
      text(' ');
      if (t.traitnotouch === true) {
        html("<strong>Don't touch my stuff!</strong> – You cannot change this NPC's weapon and armor.<br>");
      }
      text(' ');
      if (t.traitnotouchwep === true) {
        html("<strong>Don't touch my gun!</strong> – You cannot change this NPC's weapon.<br>");
      }
      text(' ');
      if (t.traitcrack === true) {
        html(
          '<strong>Crack shot</strong>' +
            ' – This NPC has a 25% chance of scoring a critical hit in combat. A critical hit above 5% will not increase his or hers skill, however.<br>',
        );
      }
      text(' ');
      if (t.traitkind === true) {
        html(
          '<strong>Kindhearted</strong>' +
            ' – This NPC raises his Happiness and Affection much faster than normal if exposed to kind acts. A kind (50+) wife applied as a Housewife also provides double Happiness raise chances. <br>',
        );
      }
      text(' ');
      if (t.traitmental === true) {
        html(
          '<strong>Mentally challenged</strong>' +
            " – This NPC's low INTELLIGENCE wrecks his chances (-95%) when trying to increase attributes and knowledge skills at Whitehaven Academy. Schools will also charge an extra $20 per day for his special needs. Appointing this NPC as an Accountant will have severe negative effects on your household.<br>",
        );
      }
      text(' ');
      if (t.traitrifle === true) {
        html(
          '<strong>Weapon focus</strong>' +
            ' – This NPC favors a specific weapon (.30-06 Rifle and the .50 cal rifle). Assigning another weapon will give him a -50 Chance penalty in all combat encounters.<br>',
        );
      }
      text(' ');
      if (t.traitjungle === true) {
        html(
          '<strong>Jungle warfare</strong>' +
            ' – While not fighting in cities and hamlet districts, this NPC receives a +5 Chance bonus to all combat rolls.<br>',
        );
      }
      text(' ');
      if (t.traitem === true) {
        html(
          '<strong>Embezzler</strong>' +
            " – Never trust this NPC with money. Assigning him as an Accountant could have severe negative effects on your household's economy. <br>",
        );
      }
      text(' ');
      if (t.traitclass === true) {
        html(
          '<strong>High demands</strong>' +
            " – This NPC will wreck your Influence (-100/day) if you're unable to pay his salary. <br>",
        );
      }
      text(' ');
      if (t.traithero === true) {
        html(
          '<strong>Hero status</strong>' +
            " – This NPC provides you with a +3 daily Influence boost as long as he's assigned to your household.<br>",
        );
      }
      text(' ');
      if (t.traitmil === true) {
        html(
          '<strong>Raised as a soldier</strong>' +
            " – This NPC will have either none or negative effects on your household if assigned to a duty that's not Follower or Guard.<br>",
        );
      }
      text(' ');
      if (t.traitage === true) {
        html(
          '<strong>Senior</strong>' +
            ' – This NPC suffers from the negative effects of aging. He or she will receive a -3 penalty to Strength and Dexterity once per year. ',
        );
        show(t.name, '_name');
        html(' disappears from the map as a hirable mercenary after reaching 65 years.<br>');
      }
      text(' ');
      if (t.traitsimple === true) {
        html(
          '<strong>Simple-minded</strong>' + ' – This NPC has an 85% penalty when assigned to Whitehaven Academy.<br>',
        );
      }
      text(' ');
      if (t.traitfamine === true) {
        html(
          '<strong>Tough times</strong>' +
            ' – This NPC increases his hit chance and damage with +5 during famines.<br>',
        );
      }
      text(' ');
      if (t.traitbus === true) {
        html(
          '<strong>Number-cruncher</strong>' +
            ' – This NPC increases the yield from your investments if assigned as an Accountant.<br>',
        );
      }
      text(' ');
      if (t.traitcor === true) {
        html(
          '<strong>Pussy trader</strong>' +
            ' – This NPC will join your slave training profession if his Affection reaches Amiable+. Results in +10% cash power yield from selling slaves at the auctions – if the NPC is assigned as a Follower.<br>',
        );
      }
      text(' ');
      if (t.trainer === true) {
        html(
          '<strong>Trainer</strong>' +
            ' – Executing training sessions with this NPC has a chance to increase your own Attributes and skills as well.<br>',
        );
      }
      text(' ');
      if (t.cloth === true) {
        html(
          '<strong>Variety</strong>' +
            ' – This NPC changes appearance – clothes, other poses, etc, if he or she reaches a certain amount of Corruption and/or Affection.<br>',
        );
      }
      text(' ');
      if (t.traitwarrior === true) {
        html('<strong>Warrior</strong> – This NPC deals an additional +3 damage in combat.<br>');
      }
      text(' ');
      if (t.traitkid === true) {
        html(
          '<strong>Good Scavenger</strong>' +
            '– Has a small chance to return with circuit boards and stimpacks if assigned as a Scavenger together with ',
        );
        if (s.activeissid === 1) {
          text('Loden');
        } else {
          text('Laika');
        }
        html('.<br>');
      }
      html('<br><br>');
      el('div', { class: 'row padd20right' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          html('<strong>CONTRACT</strong><br> $');
          show(s.issidcost, '$issidcost');
        });
        el('div', { class: 'resholderbig' }, () => {
          html('<strong>BASE SALARY</strong><br>$');
          show(t.daycost, '_daycost');
          text('/day ');
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 208) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- CURRENT TRAIT VALUES -</h3></center><hr>');
      if (t.traitadvoc >= 1) {
        el('div', { class: 'green' }, () => {
          html('<strong>ADVOCATE:</strong> ');
          show(t.traitadvoc, '_traitadvoc');
          text('/100');
        });
      } else {
        html(' <strong>ADVOCATE:</strong> ');
        show(t.traitadvoc, '_traitadvoc');
        text('/100');
      }
      html('<br>');
      if (t.npc.traitanal >= 0) {
        text(' ');
        if (t.npc.traitanal >= 51) {
          el('div', { class: 'green' }, () => {
            html('<strong>ANAL FIXATION:</strong> ');
            show(t.npc.traitanal, '_npc.traitanal');
            text('/100');
          });
        } else {
          html(' <strong>ANAL FIXATION:</strong> ');
          show(t.npc.traitanal, '_npc.traitanal');
          text('/100');
        }
        html('<br>');
      }
      text(' ');
      if (t.npc.traitartisan >= 0) {
        if (t.npc.traitartisan >= 51) {
          el('div', { class: 'green' }, () => {
            html('<strong>ARTISAN:</strong> ');
            show(t.npc.traitartisan, '_npc.traitartisan');
            text('/100');
          });
        } else {
          html(' <strong>ARTISAN:</strong> ');
          show(t.npc.traitartisan, '_npc.traitartisan');
          text('/100');
        }
        html('<br>');
      }
      text(' ');
      if (t.traitbrat >= 0) {
        if (t.traitbrat >= 51) {
          el('div', { class: 'green' }, () => {
            html('<strong>BRAT:</strong> ');
            show(t.traitbrat, '_traitbrat');
            text('/100');
          });
        } else {
          html(' <strong>BRATTY:</strong> ');
          show(t.traitbrat, '_traitbrat');
          text('/100');
        }
        html('<br>');
      }
      text(' ');
      if (t.traitbrawler >= 51) {
        el('div', { class: 'green' }, () => {
          html('<strong>BRAWLER:</strong> ');
          show(t.traitbrawler, '_traitbrawler');
          text('/100');
        });
      } else {
        html(' <strong>BRAWLER:</strong> ');
        show(t.traitbrawler, '_traitbrawler');
        text('/100');
      }
      html('<br>');
      if (t.traitdaddy >= 1) {
        el('div', { class: 'green' }, () => {
          html('<strong>DADDY ISSUES:</strong> ');
          show(t.traitdaddy, '_traitdaddy');
          text('/100');
        });
      } else {
        html(' <strong>DADDY ISSUES:</strong> ');
        show(t.traitdaddy, '_traitdaddy');
        text('/100');
      }
      html('<br>');
      if (t.traitdelicate >= 50) {
        el('div', { class: 'green' }, () => {
          html('<strong>DELICATE:</strong> ');
          show(t.traitdelicate, '_traitdelicate');
          text('/100');
        });
      } else {
        html(' <strong>DELICATE:</strong> ');
        show(t.traitdelicate, '_traitdelicate');
        text('/100');
      }
      html('<br>');
      if (t.npc.traitemo >= 0) {
        text(' ');
        if (t.npc.traitemo >= 50) {
          el('div', { class: 'green' }, () => {
            html('<strong>DETACHED:</strong> ');
            show(t.npc.traitemo, '_npc.traitemo');
            text('/100');
          });
        } else {
          html(' <strong>DETACHED:</strong> ');
          show(t.npc.traitemo, '_npc.traitemo');
          text('/100');
        }
        html('<br>');
      }
      text(' ');
      if (t.traitdom >= 51) {
        el('div', { class: 'green' }, () => {
          html('<strong>DOMINANT:</strong> ');
          show(t.traitdom, '_traitdom');
          text('/100');
        });
      } else {
        html(' <strong>DOMINANT:</strong> ');
        show(t.traitdom, '_traitdom');
        text('/100');
      }
      html('<br>');
      if (t.traitfem >= 1) {
        el('div', { class: 'green' }, () => {
          html('<strong>FEMINIST:</strong> ');
          show(t.traitfem, '_traitfem');
          text('/100');
        });
      } else {
        html(' <strong>FEMINIST:</strong> ');
        show(t.traitfem, '_traitfem');
        text('/100');
      }
      html('<br>');
      if (t.traitfrigid >= 50) {
        el('div', { class: 'green' }, () => {
          html('<strong>FRIGID:</strong> ');
          show(t.traitfrigid, '_traitfrigid');
          text('/100');
        });
      } else {
        html(' <strong>FRIGID:</strong> ');
        show(t.traitfrigid, '_traitfrigid');
        text('/100');
      }
      html('<br>');
      if (t.traitjaded >= 50) {
        el('div', { class: 'green' }, () => {
          html('<strong>JADED:</strong> ');
          show(t.traitjaded, '_traitjaded');
          text('/100');
        });
      } else {
        html(' <strong>JADED:</strong> ');
        show(t.traitjaded, '_traitjaded');
        text('/100');
      }
      html('<br>');
      if (t.npc.traitloyal >= 0) {
        if (t.npc.traitloyal >= 51) {
          el('div', { class: 'green' }, () => {
            html('<strong>LOYALTY:</strong> ');
            show(t.npc.traitloyal, '_npc.traitloyal');
            text('/100');
          });
        } else {
          html(' <strong>LOYALTY:</strong> ');
          show(t.npc.traitloyal, '_npc.traitloyal');
          text('/100');
        }
        html('<br>');
      }
      text(' ');
      if (t.npc.traitman >= 30) {
        html('<div class="green"><strong>MANHUNTER:</strong> 100/100</div>');
      } else if (t.npc.traitman === undefined) {
        html('<strong>MANHUNTER:</strong> 0/100');
      } else {
        html(' <strong>MANHUNTER:</strong> ');
        show(t.npc.traitman, '_npc.traitman');
        text('/100');
      }
      html('<br>');
      if (t.traitpure >= 75 || t.traitpure <= 24) {
        el('div', { class: 'green' }, () => {
          html('<strong>MALEVOLENT (0-24)/PURE (75+):</strong> ');
          show(t.traitpure, '_traitpure');
          text('/100');
        });
      } else {
        html(' <strong>MALEVOLENT (0-24)/PURE (75+):</strong> ');
        show(t.traitpure, '_traitpure');
        text('/100');
      }
      html('<br>');
      if (t.traitmat >= 51) {
        el('div', { class: 'green' }, () => {
          html('<strong>MATERIALISTIC:</strong> ');
          show(t.traitmat, '_traitmat');
          text('/100');
        });
      } else {
        html(' <strong>MATERIALISTIC:</strong> ');
        show(t.traitmat, '_traitmat');
        text('/100');
      }
      html('<br>');
      if (t.traitnerd >= 75) {
        el('div', { class: 'green' }, () => {
          html('<strong>NERD:</strong> ');
          show(t.traitnerd, '_traitnerd');
          text('/100');
        });
      } else {
        html(' <strong>NERD:</strong> ');
        show(t.traitnerd, '_traitnerd');
        text('/100');
      }
      html('<br>');
      if (t.traitnymfo >= 51) {
        el('div', { class: 'green' }, () => {
          html('<strong>NYMPHOMANIAC:</strong> ');
          show(t.traitnymfo, '_traitnymfo');
          text('/100');
        });
      } else {
        html(' <strong>NYMPHOMANIAC:</strong> ');
        show(t.traitnymfo, '_traitnymfo');
        text('/100');
      }
      html('<br>');
      if (t.traitoralfix >= 51) {
        el('div', { class: 'green' }, () => {
          html('<strong>ORAL FIXATION:</strong> ');
          show(t.traitoralfix, '_traitoralfix');
          text('/100');
        });
      } else {
        html(' <strong>ORAL FIXATION:</strong> ');
        show(t.traitoralfix, '_traitoralfix');
        text('/100');
      }
      html('<br>');
      if (t.traitaggro <= 24 || t.traitaggro >= 75) {
        el('div', { class: 'green' }, () => {
          html('<strong>PACIFIST (0-24)/BLOODTHIRSTY (75+):</strong> ');
          show(t.traitaggro, '_traitaggro');
          text('/100');
        });
      } else {
        html(' <strong>PACIFIST(0-24)/BLOODTHIRSTY (75+):</strong> ');
        show(t.traitaggro, '_traitaggro');
        text('/100');
      }
      html('<br>');
      if (t.traitperv >= 51) {
        el('div', { class: 'green' }, () => {
          html('<strong>PERVERTED:</strong> ');
          show(t.traitperv, '_traitperv');
          text('/100');
        });
      } else {
        html(' <strong>PERVERTED:</strong> ');
        show(t.traitperv, '_traitperv');
        text('/100');
      }
      html('<br><strong>RELIGION:</strong> ');
      show(t.traitrel, '_traitrel');
      html('<br>');
      if (t.traitperf >= 90 || t.traitperf <= 24) {
        el('div', { class: 'green' }, () => {
          html('<strong>SLOPPY(0-24)/PERFECTIONIST (90+):</strong> ');
          show(t.traitperf, '_traitperf');
          text('/100');
        });
      } else {
        html(' <strong>SLOPPY(0-24)/PERFECTIONIST (90+):</strong> ');
        show(t.traitperf, '_traitperf');
        text('/100');
      }
      html('<br>');
      if (t.traitscav >= 51) {
        el('div', { class: 'green' }, () => {
          html('<strong>SCAVENGER:</strong> ');
          show(t.traitscav, '_traitscav');
          text('/100');
        });
      } else {
        html(' <strong>SCAVENGER:</strong> ');
        show(t.traitscav, '_traitscav');
        text('/100');
      }
      html('<br>');
      if (t.traitshame >= 75) {
        el('div', { class: 'green' }, () => {
          html('<strong>SHAMEFAST:</strong> ');
          show(t.traitshame, '_traitshame');
          text('/100 ');
        });
      } else if (t.traitshame <= 24) {
        html('<strong>EXHIBITIONIST:</strong> ');
        show(t.traitshame, '_traitshame');
        text('/100 ');
      } else {
        html(' <strong>SHAMEFAST:</strong> ');
        show(t.traitshame, '_traitshame');
        text('/100');
      }
      html('<br>');
      if (t.traitextro >= 75 || t.traitextro <= 24) {
        el('div', { class: 'green' }, () => {
          html('<strong>SHY (0-24)/EXTROVERTED (75+):</strong> ');
          show(t.traitextro, '_traitextro');
          text('/100');
        });
      } else {
        html(' <strong>SHY (0-24)/EXTROVERTED (75+):</strong> ');
        show(t.traitextro, '_traitextro');
        text('/100');
      }
      html('<br>');
      if (t.traitsize >= 1) {
        el('div', { class: 'green' }, () => {
          html('<strong>SIZE QUEEN:</strong> ');
          show(t.traitsize, '_traitsize');
          text('/100');
        });
      } else {
        html(' <strong>SIZE QUEEN:</strong> ');
        show(t.traitsize, '_traitsize');
        text('/100');
      }
      html('<br>');
      if (t.traitsub >= 50) {
        el('div', { class: 'green' }, () => {
          html('<strong>SUBMISSIVE:</strong> ');
          show(t.traitsub, '_traitsub');
          text('/100');
        });
      } else {
        html(' <strong>SUBMISSIVE:</strong> ');
        show(t.traitsub, '_traitsub');
        text('/100');
      }
      html('<br>');
      if (t.traitstarlet >= 51) {
        el('div', { class: 'green' }, () => {
          html('<strong>STARLET:</strong> ');
          show(t.traitstarlet, '_traitstarlet');
          text('/100');
        });
      } else {
        html(' <strong>STARLET:</strong> ');
        show(t.traitstarlet, '_traitstarlet');
        text('/100');
      }
      html('<br>');
      if (t.traitsweet >= 75) {
        el('div', { class: 'green' }, () => {
          html('<strong>SWEET TOOTH:</strong> ');
          show(t.traitsweet, '_traitsweet');
          text('/100');
        });
      } else {
        html(' <strong>SWEET TOOTH:</strong> ');
        show(t.traitsweet, '_traitsweet');
        text('/100');
      }
      html('<br>');
      if (t.traittech >= 51) {
        el('div', { class: 'green' }, () => {
          html('<strong>TECHIE:</strong> ');
          show(t.traittech, '_traittech');
          text('/100');
        });
      } else {
        html(' <strong>TECHIE:</strong> ');
        show(t.traittech, '_traittech');
        text('/100');
      }
      html('<br>');
      if (t.npc.traitkali >= 1) {
        if (t.npc.traitkali >= 100) {
          el('div', { class: 'green' }, () => {
            html("<strong>SIREN'S TOUCH:</strong> ");
            show(t.npc.traitkali, '_npc.traitkali');
          });
        } else {
          html(" <strong>SIRENS' TOUCH:</strong> ");
          show(t.npc.traitkali, '_npc.traitkali');
          text('/100(+)');
        }
        html('<br>');
      }
      text(' ');
      if (t.traitun >= 75) {
        el('div', { class: 'green' }, () => {
          html('<strong>UNBREAKABLE:</strong> ');
          show(t.traitun, '_traitun');
          text('/100');
        });
      } else {
        html(' <strong>UNBREAKABLE:</strong> ');
        show(t.traitun, '_traitun');
        text('/100');
      }
      html('<br>');
      if (t.traitvanilla >= 1) {
        el('div', { class: 'green' }, () => {
          html('<strong>VANILLA:</strong> ');
          show(t.traitvanilla, '_traitvanilla');
          text('/100');
        });
      } else {
        html(' <strong>VANILLA:</strong> ');
        show(t.traitvanilla, '_traitvanilla');
        text('/100');
      }
      html('<br>');
      if (t.traitwarrior >= 50) {
        el('div', { class: 'green' }, () => {
          html('<strong>WARRIOR:</strong> ');
          show(t.traitwarrior, '_traitwarrior');
          text('/100');
        });
      } else {
        html(' <strong>WARRIOR:</strong> ');
        show(t.traitwarrior, '_traitwarrior');
        text('/100');
      }
      html('<br>');
      if (t.traitwild >= 1) {
        el('div', { class: 'green' }, () => {
          html('<strong>WILDBORN:</strong> ');
          show(t.traitwild, '_traitwild');
          text('/100');
        });
      } else {
        html(' <strong>WILDBORN:</strong> ');
        show(t.traitwild, '_traitwild');
        text('/100');
      }
      html('<br>');
      if (t.traitwork >= 75) {
        el('div', { class: 'green' }, () => {
          html('<strong>WORKAHOLIC:</strong> ');
          show(t.traitwork, '_traitwork');
          text('/100');
        });
      } else {
        html(' <strong>WORKAHOLIC:</strong> ');
        show(t.traitwork, '_traitwork');
        text('/100');
      }
      html('<br>');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 209) {
    text(' ');
    if (s.quest_tut === 1) {
      html(
        " Maybe I should go to Redhaven Market and talk to my old friend Ansel Motte. He's a man who knows how to survive around here. <br>" +
          '<br> Exit your house and click on the NPC icon under the Ansel quest marker to continue. ',
      );
    }
    text(' ');
    if (s.quest_tut === 2) {
      text(' ');
      if (s.ver >= 10830) {
        html(
          ' Ansel Motte is a Roaming NPC with a permanent map location. You can make him a part of your household by pressing the HIRE button next to his character picture. <br>' +
            '<br>' +
            ' There are many roaming NPCs in the world of Raana that you can employ and give various tasks, like janitors, guards, slave trainers or scavengers. <br>' +
            "<br> Return here for further instructions after you've hired Ansel. ",
        );
      } else {
        html(
          ' Make Ansel Motte a part of your household by pressing the HIRE button next to his character picture. <br>' +
            "<br> Return here for further instructions after you've hired him. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_tut === 3) {
      text(' ');
      if (s.ver >= 10830) {
        html(
          " Great, now exit the Roaming NPC Menu and click on the NPC button (bottom left corner, below the map). There, find Ansel's headbox and press the Shield (+) button to add him to your Follower Group.  <br>" +
            '<br> Do this step directly from Redhaven.  ',
        );
      } else {
        html(
          ' Great, now exit Redhaven Market and click on the Household button (bottom left corner, below the map). There, find his headbox and press the Shield (+) button to add him to your Follower Group. <br>' +
            '<br>' +
            ' When you\'re done, exit the Household menu and enter the Follower screen situated just left to the Household button. There, choose Ansel\'s Interaction symbol (top button, the "talk bubble") to proceed. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_tut === 4 && s.ver >= 10830) {
      text(" Return to Ansel's Inventory and follow the instructions there.  ");
    }
    text(' ');
    if (s.quest_tut === 5) {
      html(
        ' With Ansel as your assigned follower, head over to Marston Avenue (Exit House&gt;Westside Heights&gt;Marston Avenue) and click the "Red Devils" quest marker on the Marston Avenue district map. <br>' +
          "<br> Make sure you've equipped a firearm and at least Ansel's leather armor before proceeding.  ",
      );
    }
    text(' ');
    if (s.quest_tut === 6) {
      html(" I should speak with Ansel again when I feel I'm ready for another assignment. <br><br>");
      if (s.ver >= 10830) {
        html(
          " Enter a conversation with Ansel by returning home to your headquarters. There, click on the NPC Menu button and then press Ansel's <strong>" +
            'white Interact head</strong> at the bottom right of his character box. ',
        );
      } else {
        text(
          ' Enter a conversation with Ansel by through the Manage>' +
            'Household menu and choose the talk bubble icon next to his headbox – while at your Home. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_tut === 8) {
      html(
        " Ansel wants me to go down to Stokke Hills and speak to a local there who's setting up a new weapon store. <br>" +
          '<br>' +
          ' Stokke Hills can be reached through: "Exit House&gt;Westside&gt;Marston Avenue&gt;Stokke Hills". <br>' +
          '<br> At Stokke Hills, press the "Belial Guns" icon to enter the store. You <strong>must</strong>' +
          ' have Ansel assigned as a Follower for your first visit! ',
      );
    }
    text(' ');
    if (s.quest_tut === 9) {
      text(' ');
      if (s.beltask4 !== 1) {
        html(
          " I've been tasked with crafting 20 knives, 10 swords and 20 crossbows for the Stokke Hills militia. <br>" +
            '<br>' +
            ' Enter the crafting menu by going back to your house and press "Facilities&gt;Crafting&gt;Start Crafting". The Combat knife is craftable right away, but the Sword and Crossbow need a Smithery, which is an investment you\'re able to do in the Manage Modules section. Check the crafting tutorial (question sign at the bottom) to learn more. ',
        );
      } else {
        text(
          " Mr. Belial gave me one more assignment. If I craft 25 9mm handguns and deliver them to him, he'll provide me with a daily $60 income for as long as his store remains. ",
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 210) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<div class="padd40left padd40right written"> <br> To Miss Adrienne Keller,<br><br>' +
          " I'm sending this letter to inform you that P.K. has changed the day of your departure to the 12th next month, instead of what we originally discussed. This means we must speed things up and that you need to start preparing yourself immediately - mentally and physically. <br>" +
          '<br>' +
          " I've sent an additional box of items and clothes that are to be worn on the day of your merger. Make sure these garments are comfortable when the day comes.  <br>" +
          '<br> Best Regards, Douglas <br><br> </div>',
      );
      s.tutorial = 0;
    });
  }
  text(' ');
  if (s.tutorial === 211) {
    html(
      '<div id="wrapper2"> <center><h3>NEW BOOKSTORE OPENS IN CROW\'S END</h3></center>  <hr>' +
        " Mary Keller, wife of the distinguished Lake City entrepreneur Jonathan Keller, is determined to offer the good citizens of Crow's End a place to shop books, maps and city guides closer to home. In about a week's time, Mary's Bookstore will open up to customers at Severn Lane, a quiet street in North Crows that Mary hopes will see more traffic now that there's also newly established coffee shop in the vicinity.  <br>" +
        '<br> In an interview with The White Herald, Mary Keller says: <br><br> "<em>' +
        'I\'m ready to take the next step in my life after going through several personal hardships that I think will benefit my interactions with other people. I have failed to deliver a child to my husband for many years but we\'re now blessed with an adopted daughter, <div class="red">' +
        'Adrienne</div>' +
        ", whose squatter parents died in the Raikan fire last year. With her in mind, I've again been filled with an almost spiritual energy. Performing a good deed, while also raising a long-awaited daughter.</em>" +
        '" </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 212) {
    html(
      '<div id="wrapper2"> <center><h3>BUSINESSMAN FOUND GUILTY OF HIGH TREASON!</h3></center>  <hr>' +
        " The Purge continues after the failed coup attempt against our republic masters. Aria Bianchi's attack against The Mastersphere revealed some troublesome details about the Sphere's security and the council has accused entire divisions of either treason or neglect, sentencing over a hundred individuals to hard labor or a life-time of slavery – facing the same destiny as Aria Bianchi herself.   <br>" +
        '<br>' +
        " The last victim in our masters' purge is the esteemed millionaire Jonathan Keller, who's been transported, along with his wife, Mary Keller, to a slave ranch close to the northern borderlands. <br>" +
        '<br>' +
        " His business empire has mostly been seized by the government even if a Lake City judge stopped the disembowelment of Mr. Keller's Prometheus division, who's been taken over by his relatives. Rumors say that what's left of the Keller Empire stands to be inherited by the pair's adopted daughter, Adrienne Keller, age 16.     </div>",
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 213) {
    html(
      '<div id="wrapper2"> <center><h3>LAKE CITY MAGNATE SELLS OF PROPERTY</h3></center>  <hr>' +
        ' In the wake of confiscations and political turmoil following the purge of government appointments this year, Patrick Keller, owner of Pinelands Industries and Dovre Equestria, is the next powerful landowner in line who\'s forced to relinquish his shares in order to pay debts or avoid the republic\'s so called expropriation of "hostile assets".<br>' +
        '<br>' +
        ' While the criminal justiciar must be allowed to punish all enemies of the republic, some fear that this hasty "annexation" will further damage the economic power and stability of Ikaanos vs. the growing wealth of the northern provinces. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 214) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- CRIPPLED! -</h3></center><hr>');
      show(t.girlname, '_girlname');
      html(
        ' has sustained severe injuries! She receives a -50 hit chance in all combat encounters until both STRENGTH and DEXTERITY have risen to stable levels (10+) again.  <br>' +
          '<br>',
      );
      show(t.girlname, '_girlname');
      text(' will recover naturally if you unassign her from all duties and jobs. ');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 215) {
    t.noswitch = true;
    el('div', { id: 'wrapper3' }, () => {
      el('div', { class: 'padd40left' }, () => {
        include('SlaveValues2');
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 216) {
    html(
      '<div id="wrapper2"> <center><h3>- REDHAVEN MARKET GIRLS -</h3></center>  <hr>' +
        " Daniella, with her friends Trixie, Pox and Crystalle, are a well-known quartette of denaar addicts and whores in Redhaven, willing to perform $3 blowjobs to any man who promises that he'll not choke them while cumming. </div>",
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 217) {
    html(
      '<div id="wrapper2"> <center><h3>- THE HOLY CATHEDRAL OF THE TWO MOONS -</h3></center>  <hr>' +
        " Originally built in 2245 by the pious Holy Templar Order, an ultra-catholic organization formed during the dark 2050s, today's Crystal Hills cathedral, a 400-feet behemoth reminiscent of something from the medieval gothic era, has been transformed into the main seat of power for The Church of The Two Moons.  <br>" +
        '<br>' +
        ' The Two Moons Cult, a distant variant of Christianity mixed with Hinduism, is the official state religion of Ikaanos, popular especially among the simpler folks thanks to aggressive missionary work performed in the early 2300s.    </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 219) {
    html(
      '<div id="wrapper2"> <center><h3>TOUCH OF ADONIS</h3></center> <hr>' +
        " After spending many sessions in the dark chambers below Dockgrave Tavern, you've developed an extraordinary ability to affect and bend the minds of uncorrupted slaves. <br>" +
        ' <ul> <li>' +
        'You receive a +50 Bondage and Flagellation chance boost when training slaves with Corruption below 20.</li>' +
        ' <li>' +
        'If you bring a girl with the Vanilla Trait to orgasm during anal or vaginal sex, her Vanilla Trait Value will always decrease by one point.</li>' +
        ' </ul> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 220) {
    text(' ');
    if (s.quest_aim === 3) {
      html(
        "I've agreed to help Aimee free her little sister, Dakota, from a gang of bandits operating from Stokke Hills' old Assembly Plant. <br>" +
          "<br>I should gear up, head over to Stokke Hills and look for the kidnappers' hideout.",
      );
    }
    text(' ');
    if (s.quest_aim === 4) {
      html(
        " I've extracted Dakota from the Assembly plant in Stokke Hills, saving her from a most dreadful fate.<br>" +
          "<br> I should head back and talk to Aimee at Aimee's Goods. ",
      );
    }
    text(' ');
    if (s.quest_aim === 5) {
      html(
        " I've successfully returned Dakota to her older sister Aimee. Both girls were most pleased!<br><br>" +
          "I've also been invited to Dakota's 18th birthday. ",
      );
      if (s.dakbirth >= 1) {
        text("I should return to Aimee's Goods in ");
        el('strong', {}, () => {
          show(s.dakbirth, '$dakbirth');
          text(' day(s)');
        });
        text(' if I want to join the celebration. ');
      }
      text(' ');
      if (s.dakbirth === 0) {
        html("<br><br>Dakota's birthday is coming up! I should head to Aimee's Goods as soon as possible.");
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 221) {
    el('div', { id: 'wrapper2' }, () => {
      el('center', {}, () => {
        el('h2', {}, () => {
          text('- ');
          if (s.reli === 1) {
            text('ATHEISM');
          }
          if (s.reli === 2) {
            text('THE TWO MOONS');
          }
          if (s.reli === 5) {
            text('CHRISTIANITY');
          }
          if (s.reli === 4) {
            text('AESIR');
          }
          if (s.reli === 6) {
            text('CULT OF THE ELDER');
          }
          if (s.reli === 8) {
            text('ISLAM');
          }
          text(' -');
        });
      });
      html('<hr>');
      if (s.reli === 1) {
        html(
          ' <strong>Devotion benefits (Rank I)</strong><br><li>' +
            ' Can convert to any religion without losing WILLPOWER. </li><li>' +
            ' 10% chance to increase Devotion (+1/day, cap: 90) if Science is 80+.</li><br><strong>' +
            'Devotion benefits (Rank II)</strong><br><li>' +
            ' Can convert to any religion without losing WILLPOWER. </li><br><strong>' +
            'Devotion benefits (Rank III)</strong><br><li>' +
            ' Can convert to any religion without losing WILLPOWER. </li><br><strong>' +
            'Devotion benefits (Rank IV)</strong><br><li>' +
            ' Can convert to any religion without losing WILLPOWER. </li><li>' +
            '10% chance to increase WILLPOWER by one point per day (cap: 100).</li><li>' +
            'Can convert NPCs to your faith.</li><br><strong>Enemy religions:</strong><br><li>Islam (-15).</li>',
        );
      }
      text(' ');
      if (s.reli === 2) {
        html(
          ' <strong>Devotion benefits (Rank I)</strong><br><li>None.</li><br><strong>' +
            'Devotion benefits (Rank II)</strong><br><li>+2 Influence per day.</li><li>' +
            '+5 Persuasion/Charm bonus with other followers.</li><br><strong>' +
            'Devotion benefits (Rank III)</strong><br><li>+5 Influence per day.</li><li>-5$/daily tax.</li><li>' +
            'Can enter Emerald City without an Influence requirement.</li><li>' +
            '+10 Persuasion/Charm bonus with other followers.</li><br><strong>' +
            'Devotion benefits (Rank IV)</strong><br><li>+15 Influence per day.</li><li>Relieved from tax.</li>' +
            '<li>+25 Persuasion/Charm bonus with other followers.</li><li>' +
            'Can convert slaves and NPCs to your faith.</li><br><strong>Enemy religions:</strong><br><li>' +
            'Islam (-25).</li><li>Christianity (-25).</li><li>Cult of The Elder (-25).</li><li>Aesir (-15).</li>',
        );
      }
      text(' ');
      if (s.reli === 4) {
        html(
          ' <strong>Devotion benefits (Rank I)</strong><br><li>None.</li><br><strong>' +
            'Devotion benefits (Rank II)</strong><br><li>-2 Influence per day (down to a minimum of 600).</li>' +
            '<li>+5 combat damage.</li><li>+5 Persuasion/Charm bonus with other followers.</li><br><strong>' +
            'Devotion benefits (Rank III)</strong><br><li>-5 Influence per day (down to a minimum of 600).</li>' +
            '<li>+8 combat damage.</li><li>+10 Persuasion/Charm bonus with other followers.</li><br><strong>' +
            'Devotion benefits (Rank IV)</strong><br><li>-15 Influence per day (down to a minimum of 600).</li>' +
            '<li>+10 combat damage.</li><li>+25 Persuasion/Charm bonus with other followers.</li><li>' +
            'Can convert slaves and NPCs to your faith.</li><br><strong>Enemy religions:</strong><br><li>' +
            'The Two Moons (-15).</li><li>Islam (-15).</li>',
        );
      }
      text(' ');
      if (s.reli === 5) {
        html(
          ' <strong>Devotion benefits (Rank I)</strong><br><li>None.</li><br><strong>' +
            'Devotion benefits (Rank II)</strong><br><li>+3 Stamina points recovered per day.</li><li>' +
            '+15 Persuasion/Charm bonus with other followers.</li><br><strong>' +
            'Devotion benefits (Rank III)</strong><br><li>+5 Stamina points recovered per day.</li><li>' +
            '+25 Persuasion/Charm bonus with other followers.</li><br><strong>' +
            'Devotion benefits (Rank IV)</strong><br><li>+8 Stamina points recovered per day.</li><li>' +
            '+40 Persuasion/Charm bonus with other followers.</li><br><strong>Enemy religions:</strong><br><li>' +
            'The Two Moons (-25).</li>',
        );
      }
      text(' ');
      if (s.reli === 6) {
        html(
          ' <strong>Devotion benefits (Rank I)</strong><br><li>No Stamina drain (storms/heatwaves).</li><br>' +
            '<strong>Devotion benefits (Rank II)</strong><br><li>No Stamina drain (storms/heatwaves).</li><li>' +
            '+5 Survival chance boost (hunting/fishing).</li><br><strong>Devotion benefits (Rank III)</strong>' +
            '<br><li>No Stamina drain (storms/heatwaves).</li><li>' +
            '+15 Survival chance boost (hunting/fishing).</li><li>' +
            '+10 Persuasion/Charm bonus with other followers.</li><br><strong>' +
            'Devotion benefits (Rank IV)</strong><br><li>No Stamina drain (storms/heatwaves).</li><li>' +
            '+25 Survival chance boost (hunting/fishing).</li><li>' +
            ' +1 Stamina when walking through an outskirts district.</li><li>' +
            '+15 Persuasion/Charm bonus with other followers.</li><br><strong>Enemy religions:</strong><br><li>' +
            ' Islam (-20).</li><li>The Two Moons (-25).</li>',
        );
      }
      text(' ');
      if (s.reli === 8) {
        html(
          ' <strong>Devotion benefits (Rank I)</strong><br><li>None.</li><br><strong>' +
            'Devotion benefits (Rank II)</strong><br><li>+25 Persuasion/Charm bonus with other followers.</li>' +
            '<br><strong>Devotion benefits (Rank III)</strong><br><li>+5-7% revenue from investments.</li><li>' +
            '+50 Persuasion/Charm bonus with other followers.</li><br><strong>' +
            'Devotion benefits (Rank IV)</strong><br><li>+8-12% revenue from investments.</li><li>' +
            '+100 Persuasion/Charm bonus with other followers.</li><br><strong>Unique effects</strong><br><li>' +
            " If you don't pray five times per day, your Devotion will decrease by five points, down to a minimum of 70.</li>" +
            '<br><strong>Enemy religions:</strong><br><li>Aesir (-15).</li><li>Atheists (-15).</li><li>' +
            'Cult of The Elder (-20).</li><li>The Two Moons (-25).</li>',
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 222) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>INCENSE BURNER</h3></center><hr>');
      image(s.imgpath + 'Stuff/holderbig.png');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 223) {
    html(
      '<div id="wrapper2"> <center><h3>PROMINENT PROFESSOR MISSING!</h3></center> <hr>' +
        " Three days ago, a newly appointed WH professor, Henry Atlow, was reported missing by his colleagues at Whitehaven Academy - two months after heading out on an unsanctioned expedition toward the Celior mountain range. Mr. Atlow assured his colleagues that he and his crew should've returned by the end of November, a date they obviously missed by a large margin. <br>" +
        '<br>' +
        ' Captain Rocle Demsey, commander of Westside Gate, has commented on The Atlow expedition\'s unfortunate disappearance: "<em>' +
        "We cannot take responsibility for incidents occurring outside the Ikaanian Metro area. There's not going to be a republic-coordinated rescue attempt or any further investigations. By now, they're all presumed dead. Or enslaved.</em>" +
        '"   <br><br>' +
        ' The Academy refused to give The White Herald any further details about this incident, promptly denying any knowledge about the expedition.  </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 224) {
    el('div', { id: 'wrapper2' }, () => {
      el('div', { class: 'written' }, () => {
        html(
          ' GREETINGS!<br><br>' +
            " I really hope this letter reaches you in time my friend! I've done some further research about Riker's Canyon and this \"Gendril's Rift\" you're setting out to explore. The place is apparently a holy site for a local tribe of cultists and if you don’t tread carefully, things could get really complicated. <br>" +
            '<br>' +
            " You're ten men strong already, which is good, I just hope you and your crew arm yourselves properly so that you don’t get into more trouble than what you can handle. Celior is not like Marston Swamps or Imogen's Barrow. I know from my own experience. <br>" +
            "<br> I've also had the privilege to meet Joseph ",
        );
        show(s.pcLastName, '$pcLastName');
        html(
          " in Kingsport. Well, the man has some issues, that's for sure, but his marvelous feat of tracking down and uncovering the rumored manual is more than enough to give him an honorary place in the expedition.  <br>" +
            '<br>' +
            " I'm really sorry I couldn’t join you this time but I know you'll be generous when it comes to sharing your discoveries. <br>" +
            '<br> I wish you all the luck. May The Moons guide you! <br><br><strong>Arthur Laghassi</strong>',
        );
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 225) {
    html(
      '<div id="wrapper2"> <center><h3>COMBAT HOT KEYS</h3></center> <hr> <div class="tex17px"> • <strong>' +
        'F:</strong> Fire at Enemy.<br> • <strong>S:</strong> Strike Enemy (close combat). <br> • <strong>' +
        'C:</strong> Charge! <br> • <strong>1-5:</strong> Select Enemy target. <br> • <strong>6:</strong>' +
        ' Attack Fortification (if present). <br> • <strong>Q:</strong> Aim.<br> • <strong>E:</strong>' +
        ' Power Strike. <br> • <strong>SPACE:</strong> Hold Position/Skip turn. <br> • <strong>' +
        'A and D:</strong> Change Player weapon (left/right). <br> </div> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 226) {
    text(' ');
    if (s.quest_sera === 1) {
      text(
        'That letter from Major Valkess is interesting, maybe I should go to the Old Skyguard Outpost in Marston Swamps and see what she has in mind?',
      );
    }
    text(' ');
    if (s.quest_sera === 2) {
      text(
        ' I declined Major Valkess’ offer to train me up a group of loyal soldiers, but she said I could come back if I changed my mind.',
      );
    }
    text(' ');
    if (s.quest_sera === 3) {
      html(
        'I spoke with Major Valkess and agreed to her terms. I need to bring her 10 recruits so she can train them into a loyal fighting force for me. <br>' +
          '<br>' +
          'She recommended I capture some slaves and send them to her (Faction Overview&gt;Donate&gt;Captured slaves). ',
      );
    }
    text(' ');
    if (s.quest_sera === 4) {
      text(
        'Now that I’ve filled out the ranks, Major Valkess has asked me to acquire equipment. I need to supply 40 swords and 25 automatic rifles. It doesn’t matter where they come from, I can craft, buy, or loot them. (Faction Overview>' +
          'Donate).',
      );
    }
    text(' ');
    if (s.quest_sera === 5) {
      html(
        'With the weapons and the troops to wield them having been delivered. Major Valkess has asked me for $150,000 to cover all the other expenses of setting up a military force. <br>' +
          "<br> Fill up the fort faction's Treasury to at least $150,000 (Faction Overview&gt;Donate). ",
      );
    }
    text(' ');
    if (s.quest_sera === 6) {
      text(' ');
      if (s.serafight1 === undefined && s.serafight2 === undefined && s.serafight3 === undefined) {
        html(' All raiders have been defeated! <br><br> I should return to the fortress in Marston Swamps in ');
        show(s.serawait, '$serawait');
        text(' days to be sworn in as their new commander. ');
      } else {
        html(
          ' Raiders are currently waging war against the military outpost in Marston Swamps. I should help them clear some of the enemy troops as soon as possible. <br>' +
            '<br> The longer I wait, the more casualties and Power Value loss will my new fortress suffer. ',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 227) {
    el('div', { id: 'wrapper2' }, () => {
      if (t.ika.control <= 4) {
        html(
          '<center><h2><div class="red"><strong>ANARCHY!</strong></div></h2></center><hr>' +
            ' The following effects are currently active:<br><br><li><strong>Ammo prices:</strong> +25%</li><li>' +
            '<strong>Tendstim prices:</strong> +25%</li><li><strong>Food prices:</strong> +25%</li><li><strong>' +
            'Skyguard regeneration:</strong> -25%</li><li><strong>Bandit regeneration:</strong> +50%</li><li>' +
            '<strong>Prosperity effect:</strong> -1/day (15% risk)</li><li><strong>Escape risk (slaves):</strong>' +
            ' -10</li><li><strong>Investments:</strong> -25%</li><li><strong>' +
            'Incomes from rogue factions:</strong> +50%</li>',
        );
      }
      text(' ');
      if (t.ika.control >= 5 && t.ika.control <= 24) {
        html(
          '<center><h3>- <div class="red"><strong>DISORDER!</strong></div> -</h3></center><hr><li><strong>' +
            'Bandit regeneration:</strong> +15%</li><li><strong>Prosperity effect:</strong>' +
            ' -1/day (10% risk)</li><li><strong>Escape risk (slaves):</strong> -5</li><li><strong>' +
            'Investments:</strong> -10%</li>',
        );
      }
      text(' ');
      if (t.ika.control >= 75 && t.ika.control <= 89) {
        html(
          '<center><h3>- <div class="green"><strong>ORDER</strong></div> -</h3></center><hr><li><strong>' +
            'Bandit regeneration:</strong> -25%</li>',
        );
      }
      text(' ');
      if (t.ika.control >= 90) {
        html(
          '<center><h2><div class="green"><strong>PEACE!</strong></div></h2></center><hr>' +
            ' The following effects are currently active:<br><br><li><strong>Ammo prices:</strong> -25%</li><li>' +
            '<strong>Tendstim prices:</strong> -25%</li><li><strong>Food prices:</strong> -10%</li><li><strong>' +
            'Skyguard regeneration:</strong> +50%</li><li><strong>Bandit regeneration:</strong> -80%</li><li>' +
            '<strong>Prosperity effect:</strong> +1</li><li><strong>Escape risk (slaves):</strong> +10</li><li>' +
            '<strong>Investments:</strong> +25%</li><li><strong>Incomes from rogue factions:</strong> -75%</li>',
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 228) {
    el('div', { id: 'wrapper2' }, () => {
      if (t.ika.prosp <= 4) {
        html(
          '<center><h2><div class="red"><strong>DESTITUTION!</strong></div></h2></center><hr>' +
            ' The following effects are currently active:<br><br><li><strong>Ammo prices:</strong> +50%</li><li>' +
            '<strong>Tendstim prices:</strong> +100%</li><li><strong>Food prices:</strong> +250%</li><li><strong>' +
            'Material prices (some):</strong> -30%</li><li><strong>Bandit spawns:</strong> +25%</li><li><strong>' +
            'Fishing &amp; Hunting mod:</strong> -25</li><li><strong>Escape risk (slaves):</strong> -8</li><li>' +
            '<strong>Scavenger yield:</strong> -25%</li><li><strong>Tavern income:</strong> -35%</li><li><strong>' +
            'Influence modification:</strong> +100%</li>',
        );
      }
      text(' ');
      if (t.ika.prosp >= 5 && t.ika.prosp <= 14) {
        html(
          '<center><h2><div class="red"><strong>POVERTY</strong></div></h2></center><hr>' +
            ' The following effects are currently active:<br><br><li><strong>Ammo prices:</strong> +25%</li><li>' +
            '<strong>Tendstim prices:</strong> +50%</li><li><strong>Food prices:</strong> +100%</li><li><strong>' +
            'Material prices (some):</strong> -20%</li><li><strong>Bandit spawns:</strong> +5%</li><li><strong>' +
            'Fishing &amp; Hunting mod:</strong> -10</li><li><strong>Escape risk (slaves):</strong> -5</li><li>' +
            '<strong>Tavern income:</strong> -20%</li><li><strong>Influence modification:</strong> +25%</li>',
        );
      }
      text(' ');
      if (t.ika.prosp >= 15 && t.ika.prosp <= 24) {
        html(
          '<center><h2><strong>HARDSHIP</strong></h2></center><hr>' +
            ' The following effects are currently active:<br><br><li><strong>Ammo prices:</strong> +10%</li><li>' +
            '<strong>Tendstim prices:</strong> +25%</li><li><strong>Food prices:</strong> +50%</li><li><strong>' +
            'Tavern income:</strong> -10%</li>',
        );
      }
      text(' ');
      if (t.ika.prosp >= 75 && t.ika.prosp <= 89) {
        html(
          '<center><h2><div class="green"><strong>AFFLUENCE</strong></div></h2></center><hr>' +
            ' The following effects are currently active:<br><br><li><strong>Ammo prices:</strong> -10%</li><li>' +
            '<strong>Tendstim prices:</strong> -25%</li><li><strong>Food prices:</strong> -10%</li><li><strong>' +
            'Material prices (some):</strong> +50%</li><li><strong>Escape risk (slaves):</strong> +5</li><li>' +
            '<strong>Scavenger yield:</strong> +25%</li>',
        );
      }
      text(' ');
      if (t.ika.prosp >= 90) {
        html(
          '<center><h2><div class="green"><strong>ABUNDANCE!</strong></div></h2></center><hr>' +
            ' The following effects are currently active:<br><br><li><strong>Ammo prices:</strong> -25%</li><li>' +
            '<strong>Tendstim prices:</strong> -50%</li><li><strong>Food prices:</strong> -50%</li><li><strong>' +
            'Material prices (some):</strong> -25%</li><li><strong>Escape risk (slaves):</strong> +8</li><li>' +
            '<strong>Influence modification:</strong> -50%</li>',
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 229) {
    el('div', { id: 'wrapper2' }, () => {
      if (t.ika.corruption <= 9) {
        html(
          '<center><h2><div class="green"><strong>PURITAN</strong></div></h2></center><hr>' +
            ' The following effects are currently active:<br><br><li><strong>Corruption (NPCs):</strong>' +
            ' -2 per day down to a minimum of 18.</li><li><strong>Sexual persuasion modification:</strong>' +
            ' -25</li><li><strong>Bondage modification:</strong> -20</li><li><strong>Prostitution:</strong>' +
            ' Disabled.</li>',
        );
      }
      text(' ');
      if (t.ika.corruption >= 10 && t.ika.corruption <= 24) {
        html(
          '<center><h2><strong>ORTHODOX</strong></h2></center><hr>' +
            ' The following effects are currently active:<br><br><li><strong>Corruption (NPCs):</strong>' +
            ' -1 per day down to a minimum of 18 (Chance: 50%).</li><li><strong>' +
            'Sexual persuasion modification:</strong> -15</li>',
        );
      }
      text(' ');
      if (t.ika.corruption >= 75 && t.ika.corruption <= 89) {
        html(
          '<center><h2><div class="red"><strong>DECADENT</strong></div></h2></center><hr>' +
            ' The following effects are currently active:<br><br><li><strong>' +
            'Sexual persuasion modification:</strong> +10</li><li><strong>Bondage modification:</strong> +10</li>' +
            '<li><strong>Prostitution:</strong> Legal.</li><li><strong>Prostitution income:</strong> +25%</li>',
        );
      }
      text(' ');
      if (t.ika.corruption >= 90) {
        html(
          '<center><h2><div class="red"><strong>PERVERTED</strong></div></h2></center><hr>' +
            ' The following effects are currently active:<br><br><li><strong>Corruption increase:</strong>' +
            ' +1 per day up to a maximum of 25.</li><li><strong>Sexual persuasion modification:</strong> +50</li>' +
            '<li><strong>Bondage modification:</strong> +25</li><li><strong>Prostitution:</strong>' +
            ' Encouraged.</li><li><strong>Prostitution income:</strong> +50%</li>',
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 230) {
    text(' ');
    if (s.quest_ring <= 2) {
      text(
        'I agreed to help Mr. Haruki get his heirloom back. I should start by speaking, or investigating, a prostitute in Divine Juices known as Elin Jonsson. According to Mr. Haruki, she stole the ring while working at his store.',
      );
    }
    text(' ');
    if (s.quest_ring === 3) {
      html(
        "I've spoken to Elin Jonsson. She traded the ring to get drugs from a local pusher known as Damien Watts. <br>" +
          "<br>He supposedly lives in the ruins of Baltor Hotel. I've marked the location on my map.",
      );
    }
    text(' ');
    if (s.quest_ring === 4) {
      text('A vagrant has given me directions to Mr. Watts. I should continue.');
    }
    text(' ');
    if (s.quest_ring === 6) {
      text(
        'I should look in the lobby for one of Damien Watts "chosen" girls – who is apparently carrying Haruki\'s ring.',
      );
    }
    text(' ');
    if (s.quest_ring === 7) {
      text('I have the ring. I should bring it back to Mr. Haruki.');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 231) {
    text(' ');
    if (s.quest_mai === 1) {
      html(
        "There's a potential business opportunity in Raikan – Toshi Oshiro's old garden. Especially if I help him out of his self-inflicted economical misery. Mai-Lynn has mentioned that he was a big producer of medicinal plants and beautiful flowers before going out of business. <br>" +
          '<br><strong>Note!</strong> I need to have Mai-Lynn as an assigned follower throughout this quest! ',
      );
    }
    text(' ');
    if (s.quest_mai === 2) {
      html(
        "There's a great investment opportunity in Raikan if I can get Mr. Oshiro's lost seeds and spores out from the Hunt Research Facility in Crystal Hills. <br>" +
          '<br>' +
          " If I'm influential enough, I could arrange a \"buy-out\". There's also a less lawful approach. I'd have to get the blueprints of the facility over at Town Hall first before trying anything, however.  ",
      );
    }
    text(' ');
    if (s.quest_mai === 3) {
      html(
        "I've acquired the Hunt Laboratory blueprints from Town Hall. Seems like the bio vault lies behind two locked doors. I should bring hacking gear if I decide to do the burglar approach on this problem.<br>" +
          "<br> I also need Mai-Lynn as an assigned follower. She'll know how to identify the seeds.",
      );
    }
    text(' ');
    if (s.quest_mai === 5) {
      html(
        "I need to open that door. If it's too hard, I could sneak back in here with better equipment at a later time.<br>" +
          '<br><em>' +
          'Remember that Mai-Lynn still needs to be assigned as your follower in order to access Hunt Laboratories.</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.quest_mai === 7) {
      text('I have all the seeds and spores Mr. Oshiro asked for. I should bring them to him.');
    }
    text(' ');
    if (s.quest_mai === 8) {
      html(
        "Before Mr. Oshiro can start planting his garden, he'll need at least four units of baneclaw dung.  <br>" +
          '<br>' +
          " Baneclaws are large predators indigenous to Raana with only the charuck as their natural enemy. I need to harvest dung from their lair in Silfren woods (Darkmere&gt;Red River Basin&gt;Kahill outpost). I should prepare a team that's either small and stealthy or powerful enough to take on these beasts. ",
      );
    }
    text(' ');
    if (s.quest_mai === 9) {
      text(' I have all the dung I need. I should return to Toshi Gardens in Raikan. ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 232) {
    html(
      '<div id="wrapper2"> <center><h2><strong>HUNT LABORATORIES</strong></h2></center> <hr> <strong>' +
        'Type:</strong> Building schematics.<br> <strong>Field:</strong> Biological research (civilian).<br>' +
        ' <strong>Classified:</strong> 0.<br>  <strong>Review (Draft I):</strong> 05-05-2250.<br> <strong>' +
        'Review (Draft II):</strong> 07-08-2250.<br> <strong>Approved:</strong> 08-08-2250. <br><br><br>' +
        ' <strong>Blueprints copied!</strong> <br><br> <strong>Journal updated!</strong> </div>',
    );
    s.quest_mai = 3;
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 233) {
    html(
      '<div id="wrapper2"> <center><h2><strong>WORKSHOP FOREMEN</strong></h2></center> <hr>' +
        " While it's not necessary to appoint a foreman to have an active output from this location, an assigned foreman has the potential to greatly increase efficiency (yield) based on his or her INTELLIGENCE (= Foreman skill).      <br>" +
        '<br> <strong>Note!</strong>' +
        ' Only Servants+ can be appointed as foremen. An existing workshop automatically enables that assignment under the City Properties section. <br>' +
        '<br>' +
        " You can only produce Tech points if you have an assigned foreman with a Foreman skill that's 50+.  <br>" +
        '<br> <strong>SWEATSHOP EFFECTS (cumulative)</strong> <ul> <li><strong>Foreman skill 30+:</strong>' +
        ' Income (+5%).</li> <li><strong>Foreman skill 60+:</strong> Income (+8%).</li> <li><strong>' +
        'Foreman skill 80+:</strong> Income (+10%).</li> <li><strong>Foreman skill 120+:</strong>' +
        ' Income (+12%).</li> </ul> <strong>MANUFACTURING EFFECTS (cumulative)</strong> <ul> <li><strong>' +
        'Foreman skill below 20:</strong> Production points (-15%).</li> <li><strong>' +
        'Foreman skill 30+:</strong> Production points (+ number of assigned workers).</li> <li><strong>' +
        'Foreman skill 60+:</strong> Production &amp; Tech points (+5%).</li> <li><strong>' +
        'Foreman skill 80+:</strong> Production &amp; Tech points (+6%).</li> <li><strong>' +
        'Foreman skill 120+:</strong> Production &amp; Tech points (+7%).</li> </ul> <strong>' +
        'OTHER EFFECTS (cumulative)</strong> <ul> <li>' +
        '[MANUFACTURING] Installing a Fusion Reactor (Home&gt;Modules) boosts Production &amp; Tech point gains by 15%.</li>' +
        ' <li>' +
        '[MANUFACTURING] The business competence trait [MC] boosts Production &amp; Tech point gains by 8%.</li>' +
        ' </ul> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 234) {
    el('div', { id: 'wrapper2' }, () => {
      el('center', {}, () => {
        el('h2', {}, () => {
          el('strong', {}, () => {
            if (t.active.task === 1) {
              text('MERCHANDISE PROCESSING');
            }
            text(' ');
            if (t.active.task === 2) {
              text('MANUFACTURING');
            }
            if (t.active.task === 3) {
              text('SWEATSHOP');
            }
            text('  ');
          });
        });
      });
      html('<hr>');
      if (t.active.task === 1) {
        text(' You can drop collected Merchandise at ');
        show(t.active.name, '_active.name');
        html(
          ' and have it processed into materials. These materials will be automatically transferred to your Resource Inventory as long as: <br>' +
            '<br><li>There are at least 100 available Merchandise.</li><li>' +
            'You have one or more workers assigned to this location.</li>',
        );
      }
      text(' ');
      if (t.active.task === 2) {
        html(
          ' A manufacturing workshop produces Production Points and Tech Points, which can be used to process batches of various items such as weapons, ammunition and medical supplies – as long as you have the required resources. <br>' +
            '<br>' +
            " The speed of accumulated points is affected by your foreman's efficiency (INT), your Avg. Discipline Pool, the number of workers and upgrades. <br>" +
            '<br><strong>TECH POINTS</strong><br>' +
            ' In order to generate Tech points, used for producing high-tech goods such as plasma rifles and power cores, your foreman\'s INT has to be 50 or greater. You\'ll also need the "Complete mechanization" or higher tool upgrade. ',
        );
      }
      text(' ');
      if (t.active.task === 3) {
        html(
          'Sweatshop workers produce sellable goods from whatever materials they can find. Having a surplus stockpile of consumable Merchandise drastically increases sweatshop yield. <br>' +
            '<br><strong>Projected income:</strong> $',
        );
        print(setup.formatNumber(t.income));
        text('/day ');
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 235) {
    text(' ');
    if (s.quest_ai === 1) {
      html(
        "I've received a letter from Amir Hasan, a resident in The Palace district.<br><br>" +
          ' Amir wants to hire me for a special mission. I could check his name at Town Hall before going there.',
      );
    }
    text(' ');
    if (s.quest_ai === 2) {
      text("I've declined Amir's offer. It's better not to get too involved in the intrigues of the palace. ");
    }
    text(' ');
    if (s.quest_ai === 3) {
      html(
        'Amir wants me to take out a high-priority target that has wronged him somehow. <br><br>' +
          'The suspect, Savan Peltor, is hiding out in an abandoned house in The Wetlands – Marston Swamps.<br>' +
          "<br> He's considered armed and dangerous. I should bring a large crew.",
      );
    }
    text(' ');
    if (s.quest_ai === 4) {
      html(
        'I\'ve "dealt" with Amir\'s problem the best way I could, even if it felt like he wasn’t much of a threat for a Spheremaster.<br>' +
          '<br> I should return and claim my reward.',
      );
    }
    text(' ');
    if (s.quest_ai === 6) {
      html(
        "Amir paid handsomely for the mission and said he'll get back to me when he has more work. <br><br>" +
          'I should keep an eye open for messengers. <br><br>',
      );
      if (s.amirdays === undefined) {
        text("There's a new letter in my mail box.");
      }
      text(' ');
    }
    text(' ');
    if (s.quest_ai === 7) {
      html(
        'A man or woman calling itself "A.H." wants to meet up at the old court house in Stokke Hills. <br>' +
          '<br>The person told me to come alone after 8 p.m. (20:00).',
      );
    }
    text(' ');
    if (s.quest_ai === 8) {
      html("I was ambushed! <br><br> There was no Amir in sight. I should ask him what's going on. ");
    }
    text(' ');
    if (s.quest_ai === 9) {
      html(
        "Amir's house looks deserted. I have no idea where he is. <br><br>" +
          "I'll have to keep a careful lookout and hope he returns home soon. ",
      );
    }
    text(' ');
    if (s.quest_ai === 10) {
      html(
        'An SGPD investigator confronted me about Amir Hasan. This shit is obviously deeper than I thought. <br>' +
          '<br>' +
          " I've accepted his mission to investigate Amir's research facility - hidden in a valley just west from Kahill outpost (\"Sewo's Bend\").<br>" +
          '<br>I should bring a very powerful crew. That place is swarming with jungle horrors.',
      );
    }
    text(' ');
    if (s.quest_ai === 11) {
      text('I should investigate this place.');
    }
    text(' ');
    if (s.quest_ai === 12) {
      text(
        'I let Amir go. I probably shouldn\'t mention that for SGPD – if I don’t want to get arrested or something. I should go to Hamilton Square and tell them my mission has been "resolved". ',
      );
    }
    text(' ');
    if (s.quest_ai === 13) {
      html(
        "I've killed Amir. <br><br>" +
          "Everything's done here, I should return to SGPD in Hamilton Square now that my mission has been completed.",
      );
    }
    text(' ');
    if (s.quest_ai === 14) {
      text(
        "SGPD gave me free hands to acquire Mr. Hasan's assets as payment for the job. Lieutenant Hayes said he'd make sure any Skyguard patrols will look the other way when I \"storm\" his apartment in Esterhazy Tower, Crow's End.",
      );
    }
    text(' ');
    if (s.quest_ai === 15) {
      text('Everything in the Esterhazy Tower Penthouse, except the penthouse itself, is mine for the taking.');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 236) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h2>HOUSEHOLD STATISTICS</h2></center><hr>' +
          ' Household statistics display the overall state, focus and development of your Household, providing a quick overview of its strengths, weaknesses and current condition. <br>' +
          '<br>' +
          ' Note that several conflicting statistics might be active at the same time. This often represents the fact that there are disputing factions of NPCs within your household. <br>' +
          '<br> Household statistics might be <em>soaked</em>' +
          ' (reduced) by NPCs that are affected by it. For instance, NPCs that receive a Corruption increase due to Household Corruption, will <em>' +
          'soak</em>' +
          ' their gains from the Household Corruption attribute. The overall chance for receiving an increase is based on the <em>' +
          'current</em>' +
          " Household attribute. A 75 Household Corruption attribute means there's a 75% chance NPCs increase their Corruption when the day concludes.    <br>" +
          '<br> All Household attributes cap at 200 except for Disrepair, which caps at 500. <br><br><center>' +
          '<h4>CORRUPTION</h4></center><hr>' +
          " Corruption represents your Household's sexual openness and willingness to engage in taboo or immoral activities. Higher Corruption levels unlock new opportunities and events, but may also influence how others perceive your Household. <br>" +
          '<br><strong>Increased by</strong><br>' +
          ' • Unbound NPCs with Corruption 75+ (15% chance, +1/day per NPC).<br>' +
          ' • Unbound NPCs with the Perverted Trait (33% chance, +1/day per NPC).<br>' +
          ' • Unbound NPCs with WILLPOWER 25+, Corruption 50+ and the Feminist Trait (20% chance, +1/day per NPC).<br>' +
          ' • Legendary relics.<br> • Aria Bianchi if she has The Swallow Trait (+2/day).<br>' +
          ' • Pro-Decadence lectures at the shrine (+5 per lecture).<br><br><strong>Decreased by</strong><br>' +
          ' • Unbound NPCs with the Pure Trait (50% chance, -1/day per NPC).<br>' +
          ' • Anti-Decadence lectures at the shrine (-5 per lecture).<br><br><strong>Effects</strong><br>' +
          " • Increases NPCs' Corruption up to a maximum of 70 (",
      );
      show(s.corfester, '$corfester');
      html(
        '% chance). <br>' +
          ' • Decreases Affection (-1/day) for Iron Knights/Squires if their Corruption is below 60.<br>' +
          ' • Caps Happiness (60) of NPCs with the Liberator trait if their Corruption is below 90 and if their WILLPOWER is 1+.<br>' +
          ' • Has a chance (based on your current Influence) to increase City Corruption (+1). Max chance is 35%/day if your Influence is 250,000+ (City Corruption cap: 50-75).<br>' +
          ' • A Household Corruption that is 120+ will decrease your Influence by -50/day if City Corruption is below 25.<br>' +
          ' • A Household Corruption that is 180+ will increase your Influence by +50/day if City Corruption is 90+. Your Household Purity must also be below 60. <br>' +
          '<br><center><h4>PURITY</h4></center><hr>' +
          " Purity represents your Household's commitment to virtue, modesty and traditional moral standards. Higher Purity reflects greater restraint and resistance to corruption and immoral activities. <br>" +
          '<br><strong>Increased by</strong><br>' +
          ' • Unbound NPCs with Happiness 40+ and the Pure Trait (+1/day).<br>' +
          ' • NPCs with WILLPOWER 30+ and the Vanilla Trait (10% chance, +1/day).<br><br><strong>' +
          'Decreased by</strong><br>' +
          ' • Unbound NPCs with Corruption 75+ (15% chance, down to a minimum of 29).<br>' +
          '  • Unbound NPCs with Corruption 90+ (15% chance).<br>' +
          ' • Unbound NPCs with WILLPOWER 20+ and either the Perverted or Malevolent Trait (33% chance, down to a minimum of 9).<br>' +
          "<br><strong>Effects</strong><br>  • Decreases unbound NPCs' Malevolent Trait (-1/day, ",
      );
      show(s.purefester, '$purefester');
      html('% chance). <br> • Decreases Corruption for unbound NPCs (-1/day, minimum Corruption: 9, ');
      show(s.purefester, '$purefester');
      html('% chance). <br> • Increases Happiness (cap: 70) for NPCs with Corruption below 30 (');
      show(s.purefester, '$purefester');
      html(
        '% chance).<br>' +
          '  • A Household Purity that is 180+ will increase your Influence by +50/day if City Corruption is below 25. Your Household Corruption must also be below 60. <br>' +
          '<br><center><h4>EFFICIENCY</h4></center><hr>' +
          ' Efficiency represents the overall discipline, organization and productivity of your Household. A well-managed Household operates more smoothly, allowing tasks to be completed faster and resources to be utilized more effectively. <br>' +
          '<br><strong>Increased by</strong><br> • Head Maid and Butler NPCs with Discipline 60+ (+1/day).<br>' +
          ' • Statue of Virax (+1/day, cap: 90).<br> • The Stables (+1/day, +3/day if fully upgraded).<br>' +
          ' • Random Domestic events.<br><br><strong>Effects</strong><br>' +
          ' • Increases Discipline for unbound NPCs (cap: 60).<br> • Increases Stress (cap: 8, 25% chance).<br>' +
          ' • Yields from Sweatshops and Assembly workshops are increased by 5% if Household Efficiency is 100+.   <br>' +
          '<br><center><h4>DEPRAVITY</h4></center><hr>' +
          ' Depravity represents the level of cruelty, selfishness and moral decay within your Household. Higher Depravity reflects a culture of elitism, bullying and exploitation, reducing overall happiness while fostering resentment and social division among its members. <br>' +
          '<br><strong>Increased by</strong><br>' +
          ' • Head Maid and Butler NPCs with the Malevolent Trait (+1/day).<br>' +
          ' • Unbound NPCs with the Perverted and Malevolent Traits (+1/day, cap: 100).<br>' +
          ' • Unbound NPCs with the Malevolent Trait (+1/day, 15% chance, stacks with the effect above).<br>' +
          ' • Random Domestic events.<br> • Running ten consecutive Education sessions with <strong>' +
          'Discipline focus: On</strong> for an NPC with Corruption below 40 (+5 Depravity). ',
      );
      if (s.badfesterlesson >= 1) {
        html('<strong>Current streak:</strong> ');
        show(s.badfesterlesson, '$badfesterlesson');
        text('/10.');
      }
      html(
        '<br><br><strong>Decreased by</strong><br>' +
          ' • Unbound NPCs with Happiness 60+ and the Jester Trait (-1/day, 50% chance).<br>' +
          ' • NPCs with WILLPOWER 30+ and the Pure Trait (-1/day, 33% chance).<br><br><strong>Effects</strong>' +
          "<br>  • Decreases NPCs' Pure trait (-1/day, 15% chance).<br>" +
          '  • Decreases Happiness of NPCs that are not Malevolent and with Kindness 30+ (-2/day, down to 49, ',
      );
      show(s.hardfester, '$hardfester');
      html(
        '% chance). <br><br><center><h4>CONTENTMENT</h4></center><hr>' +
          " Contentment represents the overall satisfaction, comfort and well-being of your Household's members. Higher Contentment increases happiness, improves morale and reflects a stable environment where people feel valued, secure and fulfilled. <br>" +
          '<br><strong>Increased by</strong><br>' +
          ' • Unbound NPCs with Happiness 80+ (+1/day, cap: 80, 33% chance).<br>' +
          ' • Unbound NPCs with Happiness 70+ and Affection Loving+ (+1/day, cap: 80, 33% chance, does not stack with the effects above).<br>' +
          ' • The level of your Living Room (+',
      );
      show(s.mch.liveroom.level, '$mch.liveroom.level');
      html(
        '/day).<br> • The Lush Grove (+1/day, +3/day if fully upgraded).<br>' +
          ' • The Stables (+1/day, +2/day if fully upgraded).<br><br><strong>Decreased by</strong><br>' +
          ' • NPCs with Happiness below 70 and Affection Abhorred or worse (-2/day, 50% chance).<br>' +
          ' • Bonded or jailed NPCs with Happiness below 70 and Affection Abhorred or worse (-1/day, 75% chance, stacks with the effect above).<br>' +
          ' • Unbound NPCs with the Perverted and Malevolent Traits (-1/day).<br>' +
          ' • Unbound NPCs with the Hate trait (-1/day, down to Contentment 29).<br><br><strong>' +
          'Effects</strong><br> • Increases Happiness (+1/day, ',
      );
      show(s.goodfester, '$goodfester');
      html('% chance) for unbonded NPCs. <br> • Decreases Anger (-1/day ');
      show(s.goodfester, '$goodfester');
      html(
        '% chance) for unbonded NPCs (down to 1).<br><br><center><h4>EMANCIPATION</h4></center><hr>' +
          ' Emancipation represents the level of personal freedom, independence and self-determination that members of your Household enjoy. Higher Emancipation reflects a household where individuals have greater autonomy over their lives. It improves moral and encourage personal growth and initiative. <br>' +
          '<br><strong>Increased by</strong><br>' +
          ' • Unbound NPCs with WILLPOWER 40+, Corruption below 60 and the Advocate Trait (+1/day, chance based on Discipline and Respect).<br>' +
          ' • Unbound NPCs with WILLPOWER 25+, Corruption below 40 and the Feminist Trait (+1/day, 20% chance).<br>' +
          '<br><strong>Decreased by</strong><br>' +
          ' • Unbound NPCs with WILLPOWER below 10 and the Advocate Trait (-1/day, chance based on Discipline and Respect).<br>' +
          "<br><strong>Effects</strong><br> • Increases unbound NPCs' WILLPOWER (cap: 70, ",
      );
      show(s.freedomfester, '$freedomfester');
      html(
        '% chance). <br><br><center><h4>DEMORALIZATION</h4></center><hr>' +
          ' Demoralization represents the level of fear and emotional confidence within your Household. High Demoralization reduces affection, weakens loyalty and makes it more difficult for members to form positive relationships, especially towards you. <br>' +
          '<br>' +
          ' "It\'s in the walls." Even newly arrived NPCs will sense that something is wrong, picking up on the oppressive atmosphere and the lingering suffering of those who have lived under your roof. <br>' +
          '<br><strong>Increased by</strong><br>' +
          ' • Unbound NPCs with WILLPOWER 40+, the Advocate Trait and either the Malevolent trait or Kindness below 30 (+1/day, chance based on Discipline and Respect).<br>' +
          ' • Unbound NPCs with WILLPOWER 20+, the Dominant Trait and either the Malevolent trait or Kindness below 30 (+1/day, 20% chance).<br>' +
          ' • NPCs with a Hate Trait value of 6+ (+1/day, cap: 100).<br>' +
          ' • NPCs with a Hate Trait value of 10+ (+1-2/day, cap: 200).<br>' +
          ' • Statue of Virax (+1/day, cap: 90).<br><br><strong>Decreased by</strong><br>' +
          ' • Unbound NPCs with WILLPOWER 40+, the Advocate Trait and Kindness 60+ (-1/day, chance based on Discipline and Respect).<br>' +
          '<br><strong>Effects</strong><br>  • Decreases WILLPOWER (down to 14, ',
      );
      show(s.hardfester, '$hardfester');
      html('% chance).<br>  • Increases Fear (cap: 10, ');
      show(s.hardfester, '$hardfester');
      html(
        '% chance). <br>' +
          ' • Decreases Affection if Demoralization is 50+ for NPCs with WILLPOWER 20+, Kindness 40+ and Affection below Loving (-2/day, down to Unfriendly).<br>' +
          '<br><center><h4>DISREPAIR</h4></center><hr>' +
          " Disrepair represents the overall condition and maintenance of your Household's buildings, facilities and infrastructure. Higher Disrepair indicates deterioration and structural decay, either from neglect or household raids, and reduces its overhall efficiency and comfort. <br>" +
          '<br><strong>Increased by</strong><br> • The passing of time (+1/day, 5% chance, cap: 100).<br>' +
          ' • Domestic Events.<br> • Household raids.<br>' +
          ' • Sabotage by Unfriendly slave or convict janitors whose WILLPOWER is 60+ and Kindness is below 60 (up to +2/day).<br>' +
          ' • Stables built (+1/day).<br> • Processing Iron into Steel (+2/day).<br>' +
          ' • Processing C-boards into Gold (+2/day).<br><br><strong>Decreased by</strong><br>' +
          ' • Active Janitors.<br> • The manual repair option (Manage House &gt; Repair).<br><br><strong>' +
          'Effects</strong><br>' +
          '  • Decreases Influence (Economy &amp; Influence &gt; Influence &gt; From Disrepair).<br>' +
          ' • Adds a <em>squalor effect</em> to persuasion attempts.<br>' +
          ' • Decreases Happiness for NPCs if Disrepair is 80+ (-1/day, down to 39).<br>' +
          ' • Decreases Happiness for Materialistic NPCs if Disrepair is 80+ (-1/day, down to 14, stacks with the effects above).<br>' +
          ' • Yields from Sweatshops and Assembly workshops are decreased by 5% if Household Disrepair is between 100-199. <br>' +
          ' • Yields from Sweatshops and Assembly workshops are decreased by 15% if Household Disrepair is 200+.   <br>' +
          '<br>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 237) {
    html(
      '<div id="wrapper2"> <center><h3>THE WHITEHAVEN AWARDS</h3></center>  <hr>' +
        " This year's Whitehaven Awards brought some new faces into the spotlight of esteemed researchers and exhibited the great advances made in a wide variety of subjects since the formation of The Second Republic.  <br>" +
        '<br>' +
        ' The literature prize went to Carla Stamming, who has mesmerized an entire city with her kiosk-turning stories about the Henzelmans and their travels on Gandoria. She received a cash reward of 10,000 silver dollars; but as her latest sale revenues dwarf this handsome amount, she promised to donate most of it to the orphans of Ikaanos – a clientele Miss Stamming knows very well as she herself grew up under grim conditions in the Procom orphanages.  <br>' +
        '<br>' +
        ' Professor Amir Hasan of Emerald City received the grandest prize of all, The Golden Eagle, for his research into Artificial Intelligence and neural technology – a field that has been more or less ignored since The Severance. Professor Hasan is the first man in two centuries who has been able to reproduce the telepathic abilities shown by The Lenkov Monkeys back in the mid-2250s. <br>' +
        '<br>' +
        " Robert Trembor, one of House Teresto's chief-engineers, received The Royal Oak for his stunning technological advances in genetically engineered plants, irrigation technology and field rotation. Early calculations suggest that the crop yield from Ikaanos' ranchlands could increase by over 50% in the coming 25 years.  </div>",
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 238) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h2>SCAVENGER &amp; HUNTER REPORT</h2></center><hr><center> <strong><em>' +
          'These items have been added to your Inventory!</em></strong> </center><br><div class="tex5px"><br>' +
          '</div>',
      );
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/swag.png');
          html(' <strong>MERCHANDISE</strong><br>');
          show(s.totswagin, '$totswagin');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/tendstims.png');
          html(' <strong>TENDSTIMS</strong><br>');
          show(s.tendswag, '$tendswag');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/aenergy.png');
          html(' <strong>ENERGY CELLS</strong><br>');
          show(s.energyswag, '$energyswag');
          text(' units ');
        });
      });
      html('<br><br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/durasteel.png');
          html(' <strong>DURASTEEL</strong><br>');
          show(s.duraswag, '$duraswag');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/skins.png');
          html(' <strong>SKINS</strong><br>');
          show(s.totskin, '$totskin');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/leather.png');
          html(' <strong>LEATHER</strong><br>');
          show(s.totleather, '$totleather');
          text(' units ');
        });
      });
      html('<br><br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/foodration.png');
          html(' <strong>FOOD</strong><br>');
          show(s.totfood, '$totfood');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/meat.png');
          html(' <strong>RAW MEAT</strong><br>');
          show(s.totmeat, '$totmeat');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/pelt.png');
          html(' <strong>PELTS</strong><br>');
          show(s.totpelt, '$totpelt');
          text(' units ');
        });
      });
      html('<br><br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/art1.png');
          html(' <strong>ARTIFACT (C)</strong><br>');
          show(s.art1swag, '$art1swag');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/art2.png');
          html(' <strong>ARTIFACT (UC)</strong><br>');
          show(s.art2swag, '$art2swag');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/art3.png');
          html(' <strong>ARTIFACT (UC+)</strong><br>');
          show(s.art3swag, '$art3swag');
          text(' units ');
        });
      });
      html('<br><br>');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 239) {
    html(
      '<div id="wrapper2"> <center><h2>REPORT 35B-2299/5/5</h2></center> <hr>' +
        ' Honorable Chancellor! Allow me to present a detailed rundown on your choices for the planned reformation of our valiant Ikaanian Marine Corps. <br>' +
        '<br>' +
        " While the W.E.G.A. brand of equipment, with its roots in the arms race right before PAC joined the United Earth Federation, is of pristine quality, the H.U.L.C. armor, assembled in the Akron Factory in Ohio, is a much more durable choice. It lacks the life-supportive regeneration abilities of the W.E.G.A carcass but boosts an impressive kinetic enhancer that'll make its wearer capable of running great distances and climb most obstacles, despite carrying a battle suit weighing close to 1,000 pounds. <br>" +
        '<br>' +
        ' The W.E.G.A. autocannon is another matter, however. Also called "Cyber Cannon" by laymen due to its neural-link capabilities, the WEGA weapon was originally assembled in the Rostec plant in the heart of the old PAC. It boosts a damage output equaling a mounted anti-tank cannon, while still being light enough to be carried by one person. The W.E.G.A. ammo supply is just a fraction compared to what we have for the plasma gun, however, which means that it\'ll soon fall into disuse as long as the stargate remains closed.  <br>' +
        '<br> I therefore put my vote on the H.U.L.C. – Plasma Rifle combination. <br><br> Your servant,<br>' +
        ' <em>Balian Gray, head of supplies</em> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 240) {
    el('div', { id: 'wrapper2' }, () => {
      el('center', {}, () => {
        el('h2', {}, () => {
          if (s.infostat === 1) {
            text('LOOM');
          }
          text(' ');
          if (s.infostat === 2) {
            text('SMITHERY');
          }
          text(' ');
          if (s.infostat === 3) {
            text('FOOD SILO');
          }
          text(' ');
          if (s.infostat === 4) {
            text('LABORATORY');
          }
          text(' ');
          if (s.infostat === 5) {
            text('NANITE TUBES');
          }
          text(' ');
          if (s.infostat === 6) {
            text('POTTED PLANTS');
          }
          text(' ');
          if (s.infostat === 7) {
            text('FUSION REACTOR');
          }
          text(' ');
          if (s.infostat === 8) {
            text('TECH MODULE');
          }
          text(' ');
          if (s.infostat === 9) {
            text('ENSYS');
          }
        });
      });
      html('<hr>');
      if (s.infostat === 1) {
        html(
          '<li><strong>Enables cloth refinement</strong></li><li><strong>Enables textile production</strong>' +
            '</li><li><strong>Enables <em>Crafting</em> (clothes)</strong></li><li><strong>' +
            'Required skill:</strong> Artisan</li>',
        );
      }
      text(' ');
      if (s.infostat === 2) {
        html(
          '<li><strong>Enables scrap refinement</strong></li><li><strong>Enables c-board extraction</strong>' +
            '</li><li><strong>Enables <em>Crafting</em> (weapons &amp; armor)</strong></li><li><strong>' +
            'Enables <em>Crafting</em> (ammunition)</strong></li><li><strong>Required skill:</strong>' +
            ' Blacksmithing</li>',
        );
      }
      text(' ');
      if (s.infostat === 3) {
        html(
          ' A food silo increases Food storage to 20,000R. <br><br>' +
            ' Without a food silo, your Food storage will deplete by 5% rations/per day <em>if</em>' +
            ' accumulated rations are 2,000+. ',
        );
      }
      text(' ');
      if (s.infostat === 4) {
        html(
          '<li><strong>Enables <em>Crafting</em> (medicine equipment)</strong></li><li><strong>Enables <em>' +
            'Crafting</em> (advanced items)</strong></li><li><strong>Enables gunpowder processing</strong></li>' +
            '<li><strong>Required skill:</strong> Special</li>',
        );
      }
      text(' ');
      if (s.infostat === 5) {
        html(
          ' An active nanite tube grows 2-15 nanites per day.  <br><br>' +
            " Nanites are used for crafting tendstims and doctor's kits in your homebased lab or in constructed workshops. <br>" +
            '<br>' +
            ' Nanite tubes are a remnant from the Pre-Severance era and cannot be reverse-engineered by the scientists of today. Encased in massive shells of durasteel, these technological marvels still retain the ability to produce healing nanites, a process maintained by specialized builder nanites powered through nanotech engines fueled with sterilized water.  ',
        );
      }
      text(' ');
      if (s.infostat === 6) {
        html(
          ' About a dozen potted plants: tomatoes, EzGrow protein cucumbers, sweet lupini and the domestic haal-slope bush. <br>' +
            '<br> These plants add a +1R/day to your garden income. ',
        );
      }
      text(' ');
      if (s.infostat === 7) {
        html(
          ' The MIGA-5 portable fusion reactor, also known as "the casket", is a pre-severance artifact delivering an astonishing 1.02 TW power output. Only a handful of these machines remain in Ikaanos today. <br>' +
            '<br>' +
            ' A household with its own power supply enjoys a great deal of admiration and doesn’t need heat and electricity from outside sources.  <br>' +
            '<br>' +
            ' Acquiring a portal fusion reactor requires contacts within The Transit Department. You need at least <strong>' +
            '50,000 Influence</strong> to get your hands on one and the purchase itself costs <strong>' +
            '10,000 Influence</strong> points.  <br><br><strong>EFFECTS</strong><br><li>+25 Influence/day.</li>' +
            '<li>A permanently active Household Heating effect (+1 Contentment/day). <li>' +
            'No extra Maintenance costs for processing steel and c-boards at Workshops.</li> <li>' +
            'Workshop Production efficiency increased by 15%.</li>  </li>',
        );
      }
      text(' ');
      if (s.infostat === 8) {
        html('<br>');
        if (s.techmod === 0) {
          html(
            '<center><b>NONE</b></center><div class="tex8px"><br></div>' +
              ' Only a set of simple radio equipment and a few extension cables. This installation lacks access to "The Grid".   ',
          );
          t.level = 0;
          html(
            '<br><ul> <li>Home hacking disabled.</li> <li><strong>Flash storage:</strong> 0 KB.</li> <li><strong>' +
              'Processing unit:</strong> None.</li> <li><strong>System:</strong> None.</li> </ul>',
          );
        }
        text(' ');
        if (s.techmod === 1) {
          html(
            '<center><b>BASIC FRAMEWORK</b></center><div class="tex8px"><br></div>' +
              ' A basic SmartHome(TM) certified unit that provides access to <strong>The Grid</strong>' +
              " - a network that connects all other computers in Ikaanos. You're able to launch hacker attacks but receive a large penalty due to the equipment's lack of processing power. <br>" +
              '<div class="tex6px"><br></div><ul> <li><strong>Flash storage:</strong> 16 MB.</li> <li><strong>' +
              'Processing unit:</strong> Adranox Dual Core (6.50 GHz).</li> <li><strong>System:</strong>' +
              ' DOS B1.</li> </ul>',
          );
          t.level = 1;
        }
        text(' ');
        if (s.techmod === 2) {
          html(
            '<center><b>ADVANCED COMPUTER</b></center><div class="tex8px"><br></div>' +
              ' A stationary computer system with powerful specifications. No negative modifications when performing home-based hacker attacks. ',
          );
          t.level = 2;
          html(
            '<br><ul> <li><strong>Flash storage:</strong> 512 MB.</li> <li><strong>Processing unit:</strong>' +
              ' AMGL Deca Core (8.83 GHz).</li> <li><strong>System:</strong> Linux Phenom.</li> </ul>',
          );
        }
        text(' ');
        if (s.techmod === 3) {
          html(
            '<center><b>FUSION CORE CPU</b></center><div class="tex8px"><br></div>' +
              ' You have access to a highly advanced computer with 256 cores. The system is self-powered by a cold-fusion core that eliminates energy fluctuations and can temporarily initiate a massive over-clocking of its CPU. <br>' +
              '<div class="tex6px"><br></div><ul> <li>+10 Home hacking modification.</li> <li><strong>' +
              'Flash storage:</strong> 12 GB.</li> <li><strong>Processing unit:</strong>' +
              ' FLM Hydra Core (25.83 GHz).</li> <li><strong>System:</strong> Linux Phenom3.</li> </ul>',
          );
          t.level = 3;
        }
        text(' ');
        if (s.techmod === 4) {
          html(
            '<center><b>QUANTUM COMPUTER</b></center><div class="tex8px"><br></div>' +
              ' A quantum-based CPU, similar to the machines that control the Mastersphere. This was once a military-grade computer technology back on Earth that provides a noticeable bonus when launching home-based hacker attacks. <br>' +
              '<div class="tex6px"><br></div><ul> <li>+25 Home hacking modification.</li> <li><strong>' +
              'Flash storage:</strong> 512 GB.</li> <li><strong>Processing unit:</strong> TOR I (667.1 GHz).</li>' +
              ' <li><strong>System:</strong> Linux Phenom3.</li> </ul>',
          );
          t.level = 4;
        }
        text('  ');
      }
      text(' ');
      if (s.infostat === 9) {
        html(
          ' An ENSYS unit consists of a massive 32" X-LED display and a console box with 312 built-in games. The box supports up to four players. <br>' +
            '<br>' +
            " Among classics such as Space Ball, a player can also find The Road Crusher, Simulated Cities 3000,  Fightmania and Tullgarn's Shooter.   ",
        );
      }
      text(' ');
      if (s.infostat === 99) {
        text(' The Modules section has been moved to Manage>Manage House>Modules. ');
      }
    });
    s.tutorial = 0;
    delete s.infostat;
  }
  text(' ');
  if (s.tutorial === 241) {
    html(
      '<div id="wrapper2"> <center><h2>ALLOWANCES</h2></center> <hr>' +
        " Setting a generous allowance is a great way to increase an NPC's Happiness and Affection toward you – especially if he or she has the Materialistic Trait. <br>" +
        '<br>' +
        " Every dollar counts as chance rolls for increasing Happiness and Affection scale based on the NPC's set allowance. There are a number of <strong>" +
        'cumulative</strong> thresholds, however: <br><br> <strong>ALLOWANCE $5+</strong><br> <ul> <li>' +
        'Has a daily chance (33%) to increase <strong>Happiness (+1)</strong>' +
        " up to a maximum of 60 – if the NPC's Anger is below 3.</li> <li>" +
        'Has a small daily chance (15%) to increase <strong>Affection (+1)</strong>' +
        " up to Friendly if the NPC's Anger is 0.</li> </ul> <br> <strong>ALLOWANCE $50+</strong><br> <ul>" +
        ' <li>Has a daily chance (33%) to increase <strong>Happiness (+1)</strong>' +
        " (unlimited) if the NPC's Anger is below 4.</li> <li>Has a daily chance (33%) to increase <strong>" +
        "Affection (+1)</strong> up to Friendly if the NPC's Anger is 0.</li> <li>" +
        'Has a small daily chance (15%) to decrease <strong>Anger (-1)</strong>.</li> <li>' +
        '-1% Escape/job termination risk.</li> <li>Materialistic NPCs get an additional <strong>' +
        'Happiness</strong> point up to a maximum of 50.</li> </ul> <br> <strong>ALLOWANCE $200+</strong><br>' +
        ' <ul> <li>Has a large daily chance (85%) to increase <strong>Happiness (+1)</strong>' +
        ' (unlimited).</li> <li>Has a large daily chance (85%) to increase <strong>Affection (+1)</strong>' +
        " up to Friendly if the NPC's Anger is 0.</li> <li>" +
        'Has a medium daily chance (50%) to decrease <strong>Anger (-1)</strong>.</li> <li>' +
        '-3% Escape/job termination risk.</li> <li>Materialistic NPCs get an additional <strong>' +
        'Happiness</strong> point (unlimited).</li> </ul> <br> <strong><em>' +
        'Note! All effects below stack! An allowance of $100,000+ provides a daily +10 Affection boost, for instance.</em>' +
        '</strong> <br><br> <strong>ALLOWANCE $1,000+</strong><br> <ul> <li>Increases <strong>' +
        'Happiness (+1)</strong> (unlimited).</li> <li>Increases <strong>Affection (+1)</strong>' +
        ' up to Amiable.</li> <li>Has a large daily chance (85%) to decrease <strong>Anger (-1)</strong>' +
        '.</li> <li>-6% Escape/job termination risk.</li> <li>Materialistic NPCs get an additional <strong>' +
        'Happiness (+3)</strong> bonus (unlimited).</li> </ul> <br> <strong>ALLOWANCE $2,000+</strong><br>' +
        ' <ul> <li>Increases <strong>Happiness (+3)</strong> (unlimited).</li> <li>Increases <strong>' +
        'Affection (+3)</strong> up to Amiable.</li> <li>Decreases <strong>Anger (-1)</strong>.</li> <li>' +
        'Materialistic NPCs get an additional <strong>Happiness (+3)</strong> and <strong>' +
        'Affection (+1)</strong> bonus (unlimited).</li> </ul> <br> <strong>ALLOWANCE $10,000+</strong><br>' +
        ' <ul> <li>Increases <strong>Happiness (+4)</strong> (unlimited).</li> <li>Increases <strong>' +
        'Affection (+3)</strong> up to Amiable.</li> <li>Decreases <strong>Anger (-1)</strong>.</li> <li>' +
        'Materialistic NPCs get an additional <strong>Happiness (+5)</strong> and <strong>' +
        'Affection (+2)</strong> bonus (unlimited).</li> </ul> <br> <strong>ALLOWANCE $100,000+</strong><br>' +
        ' <ul> <li>Increases <strong>Happiness (+4)</strong> (unlimited).</li> <li>Increases <strong>' +
        'Affection (+3)</strong> up to Amiable.</li> <li>Decreases <strong>Anger (-1)</strong>.</li> <li>' +
        'Materialistic NPCs get an additional <strong>Happiness (+5)</strong> and <strong>' +
        'Affection (+2)</strong> bonus (unlimited).</li> </ul> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 242) {
    text(' ');
    if (s.quest_reds === 3) {
      text(
        'The Magistrate of Redhaven tasked me with taking care of "the smog problem" that comes from Scrapper Tom, a local I-don\'t-give-a-shit asshole who extracts metal and copper by burning cables and other scrap on his yard.',
      );
    }
    text(' ');
    if (s.quest_reds === 4) {
      text(
        "Scrapper Tom is a tough asshole. Since I can't use violence, the only option to deal with this mission is to help him set up a furnace in the Red River woodlands.",
      );
    }
    text(' ');
    if (s.quest_reds === 5) {
      if (s.freds === true) {
        text(
          "I've finally managed to get Scrapper Tom to move his business up in the hills instead of doing it down in Redhaven. I should claim my reward at the magistrate's office.",
        );
      } else {
        html(
          "I've successfully convinced Scrapper Tom to stop burning junk on his yard. I <em>could</em>" +
            " help him set up a furnace in the Red River woodlands but I've done enough to call this mission successful.",
        );
      }
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 243) {
    el('div', { id: 'wrapper2' }, () => {
      el('center', {}, () => {
        el('h3', {}, () => {
          el('div', { class: 'uppernocut' }, () => {
            show(t.traitname, '_traitname');
          });
        });
      });
      html('<hr>');
      if (t.trait === 20) {
        text(' Your mother, Mrs. ');
        show(s.pcLastName, '$pcLastName');
        html(
          ", used Denaar-X while she was carrying you, probably in an effort to cope with the demanding responsibilities as a housewife of a large household. Denaar-X is an extremely potent enhancement drug that's officially illegal due to its debilitating side-effects.  <br>" +
            '<br> Unfortunately, in Mrs. ',
        );
        show(s.pcLastName, '$pcLastName');
        html(
          "'s case, the substance transferred over to the fetus.  <br><br><em>Fortunately</em>" +
            ', you became a Z-marked baby. <br><br>' +
            ' Doctor Thomas Redburn, who did studies on Denaar-X at Hunt Laboratories back in the 2440s, established that fetuses subjected to strong doses of Denaar-X could either become Y-marked (95%), which meant life-long physical disabilities, or Z-marked (5%), which meant the opposite – enhanced skills and improved physical recovery. <br>' +
            '<br>' +
            " Persons carrying the Z-mark can be recognized by small, sparkling crystals in their irises. It's nothing you notice right away but it's relatively easy to distinguish the \"Z-marked race\" from other Ikaanians if you know what you're looking for. A Z-marked person also receives:  <br>" +
            '<br><strong> <li>+5 STRENGTH.</li>  <li>+5 DEXTERITY.</li>  <li>+10 STAMINA.</li>  <li>' +
            '+5 Melee combat.</li> <li>+5 Stamina points regeneration/night.</li>  <li>' +
            '+5 HEALTH  regeneration/night.</li>  </strong> ',
        );
      } else if (t.trait === 1) {
        html(
          ' You have a photogenic appearance that is very appreciated by the opposite sex. <br><br>' +
            ' Thanks to your good looks, there is a 20% chance to score a critical Charm/Manipulation roll when interacting with female NPCs in either Seduction, Sexual persuasion or Declare love situations.  <br>' +
            '<br> Your natural BEAUTY cap is also increased to 120. ',
        );
      } else if (t.trait === 2) {
        html(
          ' You seem to have a limitless amount of brain capacity and are able extract additional skill points from books (roughly 10-20% more than the default yield). <br>' +
            '<br>  You also receive a +10 INTELLIGENCE bonus. ',
        );
      } else if (t.trait === 3) {
        html(
          ' Instead of the default 5%, your chance of scoring a critical hit in ranged combat attacks increases with your combat experience. <ul>' +
            ' <li><strong>0-49 fought battles:</strong> 15%.</li> <li><strong>50-249 fought battles:</strong>' +
            ' 20%.</li> <li><strong>250-499 fought battles:</strong> 25%.</li> <li><strong>' +
            '500+ fought battles:</strong> 30%.</li> </ul> You can track your number of <em>fought battles</em>' +
            ' at "Manage &gt; Economy &amp; Influence &gt; Household stats (page 2)".  ',
        );
      } else if (t.trait === 4) {
        html(
          ' This trait provides a +10 Artisan and a +10 Blacksmithing bonus. <br><br>' +
            'You also start the game with a set of basic raw materials worth approximately $3,000 – an excellent <em>' +
            'foundation</em> for your budding business empire.  <br><strong> <ul> <li>' +
            '100 units of Textiles. </li> <li>200 units of Wood. </li> <li>200 units of Steel. </li> <li>' +
            '150 Merchandise. </li> </ul> </strong> ',
        );
      } else if (t.trait === 5) {
        html(
          ' Instead of the default 5%, your chance of scoring a critical hit in melee combat attacks increases with your combat experience. <ul>' +
            ' <li><strong>0-49 fought battles:</strong> 15%.</li> <li><strong>50-249 fought battles:</strong>' +
            ' 20%.</li> <li><strong>250-499 fought battles:</strong> 25%.</li> <li><strong>' +
            '500+ fought battles:</strong> 30%.</li> </ul> You can track your number of <em>fought battles</em>' +
            ' at "Manage &gt; Economy &amp; Influence &gt; Household stats (page 2)".  ',
        );
      } else if (t.trait === 6) {
        html(
          ' This powerful trait gives you a +30 chance bonus (up to natural caps) when increasing your own skills through <strong>' +
            'Basic training</strong>. <br><br>' +
            " Being Disciplined almost guarantees that you'll succeed with training sessions up to at least the professional levels (90). ",
        );
      } else if (t.trait === 7) {
        text(
          ' You can build double the amount of house and yard upgrades in one day. This trait considerably speeds up the progress of establishing your household or building a business empire.  ',
        );
      } else if (t.trait === 8) {
        text(
          ' You have a natural talent with pistols and revolvers and receive a +12 Damage bonus when using any onehanded sidearms in battle. ',
        );
      } else if (t.trait === 9) {
        text(
          " Your manhood has an impressive girth that may cause some unpleasantness when having intercourse with petite or virgin NPCs. It also has a chance to lower an NPC's WILLPOWER during sexual actions. ",
        );
      } else if (t.trait === 10) {
        html(
          " A select few males on Raana have developed an abnormal amount of semen. Ikaanos' dwindling medical profession points to passive radiation from the planet's core as a possible explanation to why this has occurred. But despite an enlarged prostate, they've discovered no signs of malignancy other than the unpleasantness it might cause the male's sexual partner. <br>" +
            '<br>' +
            ' This trait can be of a negative nature when having oral sex with inexperienced NPCs. Perverted, Oral fixated or highly Corrupted NPCs can however receive Happiness bonuses when taking your load orally. ',
        );
      } else if (t.trait === 11) {
        html(
          " You've always seen yourself as a tech nerd when growing up, honoring the old ways of using computers, the grid and accessing digital information. The world Ikaanos left behind after The Severance has always been fascinating and you often fantasize about the technological wonders of Earth that are just stories and legends on Raana today: neuralinks, the internet, smartphone disks, nanite flush experiences and Zone 9 VR adventures. <br>" +
            '<br>' +
            ' You are however utilizing the best portable computing power that Ikaanos can offer – a handheld Duraforged III Expedition unit with an octa core, 256MB of storage and an x-flash ram chip. <br>' +
            '<br>' +
            ' Your natural talent for riding the digital access points also gives you a +20 chance bonus to all hacking attempts.  ',
        );
      } else if (t.trait === 12) {
        text(
          " You got thick skin and an even thicker skull. All incoming damage is reduced by 8% thanks to your natural sturdiness. This effect stacks with an armor's Soak value.  ",
        );
      } else if (t.trait === 13) {
        html(
          ' You have always felt attracted to <em>the other side</em>' +
            ' - that magical world where gods reside, watching the how humanity struggles in their primordial soup of death, decay and destruction. <br>' +
            '<br>' +
            ' You receive an extra two Devotion points per day and have a +15 chance bonus when converting NPCs to your faith. Preaching your beliefs on the streets also adds a +15 chance bonus. <br>' +
            '<br>' +
            ' Effects are inactive if you\'re an Atheist – the default starting religion. Change your religion by navigating to "Actions &amp; Events &gt; Religion" after the tutorial.  ',
        );
      } else if (t.trait === 14) {
        html(
          " You've always had a thing for rifles. They are a natural extension of your arm – giving it a pretty impressive range.  <br>" +
            '<br>' +
            ' You start the game with a Remington Rifle and 50 rounds of 30-06 ammo. You also receive a +10 bonus to your Ranged combat skill. ',
        );
      } else if (t.trait === 15) {
        html(
          " You're an expert in subduing enemies and getting the most out of a good sale when it comes to human flesh. <br>" +
            '<br>' +
            ' You have a +15% chance to incapacitate enemies in combat and receive a +15% estimated sale price at slave auctions in Crystal Hills and Watery Eyes. ',
        );
      } else if (t.trait === 16) {
        text(
          " You've always had a thing for younger women. And they've always had a thing for you. Somehow, you know how to strike in the heart of girls in their upper teens – maybe it's your radiant comfort, your way to speak the emkid lingo or just a combination of good looks and rad humor. ",
        );
        if (s.masterage <= 21) {
          html(
            '<br><br>' +
              "Of course, you're pretty young yourself so that also plays a role in your successes with the youthful side of the opposite sex.",
          );
        }
        html('<br><br> You receive a +25 chance bonus when interacting with women aged 19 or younger. ');
      } else if (t.trait === 17) {
        html(
          " Wealthy might be an unfitting word for what you are. Sure, $5,000 is more than what many people make in one year and it's a good allowance when starting at a new place. <br>" +
            '<br>' +
            ' One of your old contacts, Mr. Paisley, gave you this sum, and a 6% share of a banking fund before passing away a couple of months ago. You helped Mr. Paisley a lot after his wife died two decades ago and since the couple had no children, the old Crystal Hills entrepreneur saw it fit to give you this "treasure" as a kind of inheritance to the son he never had.  <br>' +
            '<br> You start the game with $5,000 and a permanent <strong>Retainer perk</strong>' +
            ' that provides +$15/day. ',
        );
      } else if (t.trait === 18) {
        text(' You receive a +10 chance bonus and up to 50% extra yield during hunting actions. ');
      } else if (t.trait === 19) {
        html(
          ' You were always a popular guy, even as a young boy, and knew how to throw a party. Today is no exception. All pool parties and other party events provide an additional +1 Happiness and double the amount of Affection (as default) for all participating NPCs. <br>' +
            "<br> You're also a ladies' man – which increases your Kissing skill by 15 points. ",
        );
      } else if (t.trait === 21) {
        html(
          ' You sweat a lot. It\'s healthy, at least that\'s what your mother said when you were younger. "Getting the toxins out". It is somewhat disabling while conversing with the other sex, however. <br>' +
            '<br>' +
            ' You accumulate filth 50% faster than default. Being filthy provides noticeable chance penalties to most Charm and sexual persuasion rolls. <br>' +
            '<br> Remedy this effect by taking frequent showers. ',
        );
      } else if (t.trait === 22) {
        html(
          " You have bad eye-genes. Lots of people do. Your glasses helps somewhat but you're still having trouble targeting stuff at a distance. <br>" +
            '<br> You receive a -15 chance penalty to all Ranged combat and Hunting rolls. ',
        );
      } else if (t.trait === 23) {
        html(
          ' What a fucking friend. An old acquaintance of yours, Ansel Motte, persuaded you to invest in "The Dillinger Bush" – a pyramid scheme that impoverished almost one hundred families in the Westside-Redhaven area back in 2487. <br>' +
            "<br> You start the game with a debt of $25,000. You're deducted $25/day for one thousand days.  ",
        );
      } else if (t.trait === 24) {
        html(
          ' You like to eat. Snacks, large plates of food, ice cream and an extra topping on everything. <br>' +
            '<br>' +
            ' You consume an additional 2R (rations) per day and have a daily risk (5%) of lowering your STAMINA down to a minimum of 49. ',
        );
      } else if (t.trait === 25) {
        html(
          ' You have a permanent leg injury that forces you to walk at a slower pace. Moving through a district takes roughly double the amount of time. This effect becomes inactive if you build and upgrade The Stables.  <br>' +
            '<br> You also start the game with a <strong>DEXTERITY</strong> penalty. ',
        );
      } else if (t.trait === 26) {
        html(
          " This game changing trait disables all hostile acts in combat situations for the MC. You can only defend yourself – never hurt another man or woman who's attacking you. <br>" +
            '<br> Assigned Followers can still act as normal. <br><br><strong>' +
            'Not recommended for beginners unless you plan on having a peaceful playthrough!</strong> ',
        );
      } else if (t.trait === 27) {
        text(
          " Maybe it's an early sign of arthritis or just a sedentary lifestyle. In either case, you cannot increase your DEXTERITY beyond 70. ",
        );
      } else if (t.trait === 28) {
        text(
          ' This disadvantage has a special domestic event (2% risk/day) that involves various unlucky situations surrounding your everyday life. It ranges from dropping or breaking things to falling over a brick while walking through the city. ',
        );
      } else if (t.trait === 29) {
        html(
          " You've always been a small-limbed guy who might not be suited for brawls, battles and heavy lifting.  <br>" +
            '<br> You cannot increase your STRENGTH beyond 70. ',
        );
      } else if (t.trait === 30) {
        html(
          " You've always been a sensitive guy who caves when there are too many emotions in play.  <br><br>" +
            ' You cannot increase your WILLPOWER beyond 70. ',
        );
      } else if (t.trait === 31) {
        html(
          ' Your body resembles a statue from the classical era – muscular, lean and perfect in every possible way. <br>' +
            '<br> You receive a noticeable boost to your STRENGTH, DEXTERITY, STAMINA and Melee combat skill. ',
        );
      } else if (t.trait === 32) {
        html(
          ' You are a true perfectionist and an alpha example of the human race.  <br><br>' +
            ' You start the game with a bonus to almost every Attribute and Skill. ',
        );
      } else if (t.trait === 33) {
        html(
          " The Stryker V3 implant was developed during the 2210s as a natural alternative to the H.U.L.C. and PAC utility armors that used power cores to enhance the wearer's dexterity and strength. <br>" +
            '<br>' +
            " This implant adds advanced brushless, piston-driven nanite-reinforced micro engines to the joints, using the body's natural heat and fat reserves as fuel.  <br>" +
            '<br>' +
            " Unfortunately, the toll on the wearer's body became too much to justify the efficiency vs atrophy factor and the project was officially scrapped in 2220. It remained a very popular implant for wealthy amateur sportsmen and within the elite circles of age hackers.  <br>" +
            '<br> Rumors say, however, that <em>Stryker V3</em>' +
            " operations are still performed up on the Mastersphere – despite the centuries that've passed since The Severance. You know that these rumors are true, as you're one of the fortunate carriers on Raana. <br>" +
            '<br> The Stryker V3 implant adds a +20 damage bonus to all <em>Power strikes</em>' +
            ' in melee combat but the extreme eruption of kinetic force also costs 3 Health points per attack.  ',
        );
      } else if (t.trait === 34) {
        html(
          " You start the game with a small quest that'll lead you to a family secret. Check your journal <strong>" +
            'after</strong> going through the Tutorial.  ',
        );
      } else if (t.trait === 35) {
        text(
          " You've been an investor all your life and now you have almost one million dollars at your disposal. That's an ordinary worker's salary for 50 years. ",
        );
      } else if (t.trait === 36) {
        text(' You start the game with a trustworthy high-tier Coilgun rifle and 200 units of MAG ammunition. ');
      } else if (t.trait === 37) {
        text(
          " You've carried your father's Great Sword since age 16, when you were strong enough to wield it. This high-tier, solid durasteel weapon is one of the most powerful melee weapons available.  ",
        );
      } else if (t.trait === 38) {
        text('  You have an extensive library and start the game with all available level 1-3 skill books.  ');
      } else if (t.trait === 39) {
        text(
          " You've invested in a $10,000+ combat suit decked with durasteel plates. It's good to always be heavily protected in a city like Ikaanos. ",
        );
      } else if (t.trait === 40) {
        text(
          ' You start the game with an extra 25,000 Influence after a long life of adventures, accomplishments and "the right connections".  ',
        );
      } else if (t.trait === 41) {
        html(
          ' You start the game with a relatively obedient slave: the slim-waisted 19-year-old Adora Sanor.  <br>' +
            '<br>' +
            " Miss Sanor grew up in an impoverished household but carries a professional passion for improving her current Master's household. She starts the game with the Submissive, Workaholic and Perfectionist traits. <br>" +
            '<br> The ownership of Adora Sanor is also included in the Slaver III (Expert) level. ',
        );
        if (s.back_slave === 3) {
          html(
            '<br><br><div class="red">NOTE!</div>' +
              " You're already an Expert slaver. Picking this trait will have no additional effects!",
          );
        }
        text(' ');
      } else if (t.trait === 42) {
        html(
          ' You stand close to seven feet tall, with a body frame that more resembles a Beryll Monkey than an ordinary human. <br>' +
            '<br><li>STRENGTH caps at 200.</li><li>STAMINA caps at 150.</li><li>' +
            'Major penalties to increase DEX past 60.</li><li>+3 Food Ration consumption/day (MC).</li><li>' +
            '+15 Health points.</li>',
        );
      } else if (t.trait === 43) {
        html(
          " You start the game with an un-occupied but fully built Tavern next to the MC's house in Redhaven. <br>" +
            '<br>' +
            ' Note that you have to manually assign a barkeeper and workers to start receiving input from this location. ',
        );
      } else if (t.trait === 44) {
        text(
          " You're able to execute one extra training and homeschooling session per day. This extra session can be done alone or together with NPCs. ",
        );
      } else if (t.trait === 45) {
        html(
          " You've always been a dabbler in fringe science and know a lot about obscure rituals, incantations and forgotten legends. <br>" +
            '<br> You start the game with a +10 boost to your Occult skill. ',
        );
      } else if (t.trait === 46) {
        html(
          ' You are a strict and domineering disciplinarian. Homeschooling sessions receive an extra +15 modification and have a chance to: <br>' +
            '<br><li>Increase the Submissive trait (15%).</li><li>Increase the Perfectionist trait (15%).</li>' +
            "<li>Decrease the NPC's Stamina by 5 points (100%).</li><br>" +
            ' All bonuses and effects are doubled if using the "Discipline" focus.  ',
        );
      } else if (t.trait === 47) {
        html(
          ' You have a shady past and enjoy a high status in the criminal underworld. <br><br><li>' +
            'The Underworld is unlocked at game start.</li><li>+15 Bandit faction standing.</li><li>' +
            '+4 Carozza faction standing.</li><li>All burglar domestic events are disabled.</li><li>' +
            '-50 Influence per day if your Influence is 750+</li><li>' +
            '-150 Influence per day if your Influence is 10,000+</li><li>' +
            '-25% Palace Rating accumulation speed.</li><li>No income from City Control.</li><li>' +
            'Special dialogues enabled.</li>',
        );
      } else if (t.trait === 48) {
        html(
          ' You might not be a <em>real</em>' +
            ' pharmacist but you start the game with an impressive collection of powerful chems: <br><br>' +
            " • x15 Tendstims (+20 Health).<br> • x5 Combat tendstims (+20 Health).<br> • x3 Doctor's kits.<br>" +
            ' • x1 Mindmancer.<br> • x1 NeuraClean.<br><br>' +
            ' This trait also comes with some basic medical training, which applies a +10 modifier to your Medicine skill. ',
        );
      } else if (t.trait === 49) {
        html(
          " You're one of God's chosen on Raana – at least according to the visions you've had since an early age. <br>" +
            '<br> You start the game as a <strong>Devoted (110 points)</strong>' +
            ' Catholic and can never change your religion later in game.  <br><br>' +
            ' In addition to this, you also gain a <strong>+5 Standing</strong>' +
            ' Catholic Church faction boost and start with a unique melee weapon <strong>(Sacred mallet)</strong>' +
            " that'll deal more damage as long as your Devotion is 100+.  ",
        );
      } else if (t.trait === 50) {
        html(
          " You're an oathsworn Aesir – devoted to the old Gods, and would never sway from the true beliefs lectured by the priests at Warrior Hall.  <br>" +
            '<br> You start the game as a <strong>Devoted (110 points)</strong>' +
            ' Aesir and can never change your religion later in game. <br><br> You also gain a <strong>' +
            '+7 Standing</strong>' +
            ' Aesir tribe faction boost and deal an additional +3 combat damage when using melee weapons.  ',
        );
      } else if (t.trait === 51) {
        html(
          " You wouldn't be considered weak – you're simply incapable of truly excelling in any particular field. <br>" +
            '<br> All your ATTRIBUTES and Skills are capped at 85. <br><br>' +
            ' Technically, your ATTRIBUTES and Skills <em>can</em>' +
            ' rise above 85, but each point above the cap is temporary. Whenever you Conclude Day, all ATTRIBUTES and Skills above 85 are reduced by -1. ',
        );
      } else if (t.trait === 52) {
        html(
          " You're the very opposite of attractive, cursed with unsettling features and an appearance that tends to leave a poor first impression. Ever since childhood, you've been haunted by mocking glances, cruel whispers and the lingering feeling that people judge you the moment they lay eyes on you. <br>" +
            '<br><strong>EFFECTS</strong><br> • -10 Beauty modifier.<br> • BEAUTY Attribute is capped at 30.<br>' +
            ' • You can only increase Beauty up to 35 with the help of cosmetic surgery.<br>' +
            ' • An extra "Ugly effect" chance penalty when dealing with Superficial NPCs.<br>' +
            ' • Increased Fear (max +2) when talking dominantly toward young (age &lt;22) or Superficial NPCs. ',
        );
      } else if (t.trait === 53) {
        html(
          ' You are like an alpha lion, king of your own pride, only enjoying the company of women while viewing other adult men as rivals, nuisances or unnecessary competition. You feel more at ease surrounded by feminine energy and tend to avoid male companionship whenever possible. <br>' +
            '<br>' +
            ' Other adult men can sense this energy whenever they are around you, often leading to tension, rivalry or occasional confrontations. <br>' +
            '<br><strong>EFFECTS</strong><br>' +
            ' • All adult (age 18+) male NPCs suffer a daily -2 Affection drop (down to Unfriendly).<br>' +
            ' • All adult male NPCs have a daily 25% risk of increasing their Anger (+1, cap: 5).<br>' +
            ' • All adult male NPC Followers receive a -15 combat penalty, if their HEALTH is full.<br>' +
            ' • You cannot <strong>Hang out (special event)</strong> with adult males.<br>' +
            ' • A 40-70% risk of quarrel events during parties attended by adult males.<br>' +
            ' • Adult males attending pool parties will not receive a base Affection gain. Affection can still be raised by the Party Animal Trait, however.<br>',
        );
      } else if (t.trait === 60) {
        html(
          " Your over-righteous ideals prohibit you from making deals with shady business ventures such as distilleries, Gero Falkenstein's store, The Wrool Cat Wranglers, Carozza Hall and The Bandit faction.   <br>" +
            '<br> "Theft" attempts at various vendors and other institutions are also blocked.  <br><br>' +
            ' Buying contraband and forged documents may also result in penalties, or be completely prohibited. ',
        );
      } else if (t.trait === 61) {
        html(
          ' Your body automatically destroys the TZ-22 and SL-A nanites found in tendstims and combat stimpacks.  <br>' +
            '<br>' +
            ' All fast-healing substances are therefore more or less useless and you have to depend on your natural healing rate to recover from wounds. ',
        );
      } else if (t.trait === 62) {
        html(
          " You cannot think straight when at Normal Craving or higher and receive cumulative penalties to hit rolls during combat, homeschooling sessions and training (MC's stats). <br>" +
            '<br><li><strong>Normal craving:</strong> -6 chance penalty. </li><li><strong>' +
            'Strong craving:</strong> -12 chance penalty. </li><li><strong>Huge craving:</strong>' +
            ' -24 chance penalty. </li><li><strong>Constant hardon+:</strong> -48 chance penalty. </li>',
        );
      } else if (t.trait === 63) {
        html(
          ' During an underground scavenging trip a couple of years ago, a tunnel collapsed and you got lost below the city for weeks. You eventually managed to get out but the horrors you encountered down there took a toll on your mental state. <br>' +
            '<br>' +
            ' You start the game with a -10 WILLPOWER penalty but finishing the Prowler in The Depths questline will immediately restore those points. ',
        );
      } else if (t.trait === 64) {
        html(
          ' You work better alone. If your combat group includes more than one Follower, you suffer a -20 hit chance penalty. All training sessions (training grounds/dojo) are also subjected to a -20 chance modifier (MC only) when other participants are present. <br>' +
            "<br> However, if <em>you're alone</em>" +
            ', you receive a +20 chance bonus to hit and a +5 damage modification for all weapons when engaging in combat, and a +20 modification to all improvement rolls for training grounds/dojo sessions. ',
        );
      } else if (t.trait === 55) {
        text(' ');
        if (s.famna === undefined) {
          text(' ');
          include('RanGirl');
          text(' ');
          s.wifename = t.name;
          text(' ');
          s.wifefocus = 'domestic';
          text(' ');
          include('RanGirl');
          text(' ');
          s.dauname = t.name;
          text(' ');
          include('RanMale');
          text(' ');
          s.sonname = t.name;
          text(' ');
        }
        text(' ');
        s.famna = 2;
        html(
          " You start the game with a loyal family that'll stand by your side no matter what difficulties Ikaanos might throw your way. <br>" +
            '<br> Your lovely wife, ',
        );
        action(
          () => {
            show(s.wifename, '$wifename');
          },
          () => {
            include('RanGirl');
            text(' ');
            s.wifename = t.name;
            t.read = 55;
            s.tutorial = 243;
            text(' ');
            popup('QuestTexts');
          },
        );
        text(', is a family-devoted woman in her mid-30s. She has a');
        if (s.wifefocus !== 'domestic' && s.wifefocus !== 'combat') {
          text('n');
        }
        text(' ');
        action(
          () => {
            show(s.wifefocus, '$wifefocus');
          },
          () => {
            text(' ');
            if (s.wifefocus === 'domestic' && s.famna === 2) {
              s.wifefocus = 'combat';
              s.famna = 1;
            }
            text(' ');
            if (s.wifefocus === 'combat' && s.famna === 2) {
              s.wifefocus = 'academic';
              s.famna = 1;
            }
            text(' ');
            if (s.wifefocus === 'academic' && s.famna === 2) {
              s.wifefocus = 'entertainment';
              s.famna = 1;
            }
            text(' ');
            if (s.wifefocus === 'entertainment' && s.famna === 2) {
              s.wifefocus = 'domestic';
              s.famna = 1;
            }
            text(' ');
            t.read = 55;
            s.tutorial = 243;
            text(' ');
            popup('QuestTexts');
          },
        );
        html(' focus.  <br><br> You also have two kids, a beautiful 12-year-old daughter, ');
        action(
          () => {
            show(s.dauname, '$dauname');
          },
          () => {
            include('RanGirl');
            text(' ');
            s.dauname = t.name;
            t.read = 55;
            s.tutorial = 243;
            text(' ');
            popup('QuestTexts');
          },
        );
        text(', and a 16-year-old son, ');
        action(
          () => {
            show(s.sonname, '$sonname');
          },
          () => {
            include('RanMale');
            text(' ');
            s.sonname = t.name;
            t.read = 55;
            s.tutorial = 243;
            text(' ');
            popup('QuestTexts');
          },
        );
        text(", who tries his best to follow in his father's footsteps. ");
        if (s.masterage >= 30) {
          text(' ');
        } else {
          html('<br><br> While ');
          show(s.dauname, '$dauname');
          text(' and ');
          show(s.sonname, '$sonname');
          html(' are not your biological children, they definitely see you as their <em>real</em> father.    ');
        }
        html('<br><br>');
        image(s.imgpath + 'Player/fam.jpg');
        html('<br>');
      } else if (t.trait === 100) {
        html(
          " You've established an impressive network of contacts within Ikaanos' medical community. Numerous physicians, medical suppliers and influential figures know your name, giving you access to valuable connections and exclusive benefits. <br>" +
            '<br>' +
            " This Expert level grants you a 25% discount on all tendstim purchases. You also begin the game with 40 tendstims and 10 Doctor's kits. <br>" +
            '<br><strong>Medical employment (Reputation 150):</strong>' +
            " You begin the game with an active assignment at Crystal Heights Hospital (Doctor's Hall). <br><br>" +
            " Your connections at the Doctor's Hall also grant you a valuable privilege: <strong>" +
            'free medical treatment</strong> for yourself and your entire party once every two days. ',
        );
      } else if (t.trait === 56) {
        html(
          ' You’re sitting on an incredible pre-Severance stash of Energy cells that’ve been in your family for generations. <br>' +
            '<br>' +
            ' You start the game with 5,000 Energy cells, which can be used as powerful crafting materials – or as deadly ammo for plasma rifles. ',
        );
      } else if (t.trait === 57) {
        html(
          ' You have a remarkable knack for deadly headshots.  <br><br>' +
            ' All ranged attacks deal an additional damage dice (+1D20 damage). ',
        );
      } else if (t.trait === 58) {
        html(
          ' The H.U.L.C. armor is a pre-severance power suit developed at the Akron weapon industry complex in the 22nd century. <br>' +
            '<br>' +
            ' It’s remarkable soak (53) and fusion-powered joint-engines turn any wearer into a nigh-undefeatable opponent. ',
        );
      } else if (t.trait === 59) {
        html(
          ' For you, the gray masses of Ikaanos’ industrial workers feel like a galaxy away. Thanks to an old inheritance, you never have to think twice when offering the most expensive drinks to a dinner date.  <br>' +
            '<br>' +
            ' You start the game with 5,000,000 dollars – enough cash to upgrade your mansion and hire a team of elite soldiers. ',
        );
      } else if (t.trait === 101) {
        html(
          " You're a combat veteran who've fought many battles and killed hundreds of enemies during your long career as a mercenary, guard and republic soldier. Due to your warfare experience, you start the game with these boons: <br>" +
            '<ul> <li>x1 Combat armor suit.</li> <li>x2 Combat armor suits (for NPCs).</li> <li>' +
            'x1 Automatic rifle and 200 rounds of 7.62 ammo.</li> <li><strong>Standing (Ikaanos):</strong>' +
            ' <div class="green">+5.</div></li> </ul><div class="tex8px"><br></div>' +
            " Thanks to one of your tours in The Border Wars, you're also able to hire <strong>" +
            'Einar Corso</strong>' +
            ' (mercenary NPC located in Westside Heights) with a noticeably reduced salary as you share an unbreakable bond of brotherhood. ',
        );
      } else if (t.trait === 102) {
        html(
          " You're a noteworthy scholar that starts with an active Academy assignment and a high Academy standing value.  <br>" +
            '<br> The income ($200/day) from your book, ',
        );
        show(s.bookname, '$bookname');
        text(', is more than enough if you want to retire and live a humble life as an amateur researcher.  ');
      } else if (t.trait === 103) {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="vendorleft tex15px left padd20left">' +
              " You've felt a spiritual connection to the wilderness of Raana since you were a small child and knew how to hunt and survive long before entering adulthood. <br>" +
              '<br>' +
              ' A couple of years ago, you discovered a perfect and undisturbed hunting location in the Darkmere area, which only you have access to. This location provides meat and pelts – which are both valuable commodities inside the city. <br>' +
              '<br>' +
              ' You also lose 75% less Stamina during hunting excursions thanks to your natural way of moving through forests and bushlands.   </div>',
          );
          el('div', { class: 'resholderbig padd10right' }, () => {
            image(s.imgpath + 'Player/hunt3.jpg');
          });
        });
      } else if (t.trait === 104) {
        t.aw = 55;
        t.ah = 168;
        if (s.measure === 1) {
          text(' ');
          t.showw = '_aw kg';
          text(' ');
          t.showh = '_ah cm';
          text(' ');
        } else {
          text(' ');
          t.showlbs1 = t.aw;
          text(' ');
          t.showlbs2 = t.showlbs1 *= 2.2;
          text(' ');
          t.showw = t.showlbs2;
          text(' ');
          t.showh = Math.round(t.ah * 0.3937);
          text(' ');
        }
        el('div', { class: 'row' }, () => {
          el('div', { class: 'vendorleft tex15px left padd20left' }, () => {
            html(
              '<strong>Age:</strong> 19.<br><strong>Body type:</strong> Normal.<br><strong>Corruption:</strong>' +
                ' Low.<br><strong>Discipline:</strong> Medium.<br><strong>Weight:</strong> ',
            );
            if (s.measure === 2) {
              print(t.showw.toFixed(0));
              text(' lbs');
            } else {
              show(t.showw, '_showw');
            }
            html('<br><strong>Height:</strong> ');
            if (s.measure === 1) {
              show(t.showh, '_showh');
            } else {
              text(' ');
              print(Math.floor(t.showh / 12));
              text('′');
              print(t.showh % 12);
              html('″<br>');
            }
            html(
              '<br>' +
                " You acquired Adora Sanor roughly a year ago and she has become a relatively docile servant since then. While the girl's an expert in performing oral services and working as a maid, her other skills are still lacking, however. <br>" +
                '<br>' +
                " But that's okay. One should view Miss Sanor as a blank page, still young and with lots of potential, ready to be shaped and decorated into whatever purpose fate has decided for her.  <br>" +
                '<br>' +
                ' If you finish the Character Creation Process with this trait active, Adora Sanor will be immediately added to your household. ',
            );
          });
          el('div', { class: 'resholderbig' }, () => {
            image(s.imgpath + 'AvRan/Av212/spe.png');
          });
        });
      } else if (t.trait === 105) {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="vendorleft tex15px left padd20left">' +
              " You are a true entrepreneur, in body and mind, with a natural talent to become one of Ikaanos' greatest (and wealthiest) crafters. <br>" +
              '<br>' +
              ' Your many connections provide you with a 5% revenue increase from all investments, including vassalized factions. <br>' +
              '<br> Your workshops also produce 10% extra Production points per day.  </div>',
          );
          el('div', { class: 'resholderbig padd10right' }, () => {
            image(s.imgpath + 'Player/bus3.jpg');
          });
        });
      } else if (t.trait === 106) {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="vendorleft tex15px left padd20left">' +
              ' You are a true spymaster, with a lifetime of secrets behind you and a quiet network of informants, couriers and contacts that report to you. <br>' +
              '<br>' +
              ' Your Spy Network operations produce 10% more intel, and your agents are 25% less likely to be exposed. <br>' +
              '<br> Your Spy Chief also gets +5 to their rating, which helps unlock higher network tiers.  </div>',
          );
        });
      } else {
        text(' ');
        show(t.trait, '_trait');
        text(' ');
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 244) {
    html(
      '<div id="wrapper2"> <div class="written tex16px padd10left padd10right"> Dear brother!<br> <br>' +
        " I know you're the imperialist spender type so I hadn't any other choice than to trust this with your newly acquired slave. You got good taste, though! She's a keeper! Glad she's part of the family. Glad she's part of our destiny.  <br>" +
        '<br>' +
        " I have information. Bad stuff. I've seen it in my dreams and I've managed to confirm it through other venues that I shall not mention due to their corrupted nature. But no avenue is too perverted or too dangerous to take in the quest I am about to venture out on. A quest that is both inwards and outwards. The cosmic Godhead guides me in some way, I believe, on the physical plane, and it is her will that I do the commands that have been channeled down through my chakras and now enacted materialistically.   <br>" +
        '<br>' +
        ' I am far, far gone when you read this, but you should know that I did my best to stop it. Things are probably very bad where you are now and I hope the items that your precious girl has revealed can be of assistance. I have strong confirmation that The Saaraths are very sensitive to below zero temperatures. The WEGA cannisters, with their <strong>' +
        'absolute</strong>' +
        " zero and armor penetrating capabilities should do the trick. I've purchased these from an old contact of mine. I also saved some gold. You must, must, must find a way to use these projectiles. There are a few autocannons left out there. I know it. <br>" +
        '<br>' +
        ' Okay. No time to write more. I shall proceed and straddle the cosmic fate that Godhead wants me to complete. <br>' +
        '<br> See you on the other side, my brother! </div> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 245) {
    html(
      '<div id="wrapper2"> <center><h2><strong>BARKEEPER</strong></h2></center> <hr>' +
        ' You have to assign a barkeeper if you want an active output from this location.  <br><br>' +
        ' An existing tavern automatically enables the barkeeper assignment under the Duties section. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 246) {
    html(
      '<div id="wrapper2"> <center><h2><strong>MUSIC DUO WINS PRIZE</strong></h2></center> <hr>' +
        ' The latest duet with singer Lezlie Winnipeg and Tuner Jackson is the most well-played song on the Ikaanian radio since the Noche a Bahia fever in the early 2480s.   <br>' +
        '<br>' +
        ' The duo scored the Dox Reward after their live performance on the Covaar Stage just a few weeks ago, earning them not only an impressive sum of cash but also great renown throughout the republic.  </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 247) {
    html(
      '<div id="wrapper2"> <center><h2><strong>SINGER-MUSICAN CHARGED FOR EMBEZZLEMENT</strong></h2>' +
        '</center> <hr>' +
        " One of Ikaanos' well-known party animal and manager, Tuner Jackson, was questioned about the Huurl Debacle surrounding Miss Lezlie Winnipeg earlier this year. Mr. Jackson claimed his innocence but the magistrate provided new evidence that suggested Mr. Jackson's participation in the scheme that was supposedly set up by the Huurl Brothers before they left for New Eden in December. <br>" +
        '<br> Another round of hearings is scheduled for Jan 22nd, 2488. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 248) {
    t.nursepoints = t.npc.discipline;
    t.nursepoints /= 10;
    if (t.npc.dayblock >= 1 && t.npc.dayblock !== 999) {
      t.nursepoints /= 2;
    }
    t.nursepoints = Math.round(t.nursepoints);
    t.h = t.npc.med;
    t.h /= 8;
    t.h = Math.round(t.h);
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<h3><center><strong>- NURSE –</strong></center></h3><hr><div class="row">' +
          ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> None<br> <strong>' +
          'Hours:</strong> Special<br> </div> <div class="questleft future tex18px"> <strong>Age:</strong>' +
          ' Any<br> <strong>Risks:</strong> <div class="green">None</div> </div> </div><br>' +
          ' A nurse caters to all injured occupants in your household, prioritizing the Master first. <br><br>',
      );
      show(t.girlnames, '_girlnames');
      html(
        ' <strong>Medic skill</strong> (amount of regained Health points) and <strong>Discipline</strong>' +
          ' (number of max people treated per day) are paramount to ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' efficiency.  <br><br> If ');
      show(t.girlname, '_girlname');
      text(' is assigned to another day job, except as a follower, ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' capabilities to treat your household is decreased by 50%. <br><br>' +
          ' A nurse doesn’t deplete tendstims but requires $5 in materials <em>per</em> healing session. <br>' +
          '<br>' +
          " A nurse with Kindness 40+ or the Pure Trait will also increase and NPC's Happiness by +2 points per day if it's below 30. The nurse also decreases all types of sexual wear with 20 points per type, if you have <em>" +
          'Ointments</em> in your inventory. <br><br><strong>CURRENT EFFICIENCY:</strong><br>',
      );
      if (t.npc.med >= 25) {
        el('li', {}, () => {
          html('<strong>Max patients/day:</strong> ');
          show(t.nursepoints, '_nursepoints');
          text('.');
        });
        el('li', {}, () => {
          html('<strong>Health restored:</strong> +');
          show(t.h, '_h');
          text('/NPC.');
        });
        html('<li><strong>Sexual wear:</strong> +20/NPC (requires ointment!).</li>');
      } else {
        html(
          '<div class="red">Insufficient knowledge!</div><br>' +
            ' This title requires a minimum Medicine skill of 25+. ',
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 249) {
    text(' ');
    t.npcz = 1;
    text(' ');
    t.maidz = 0;
    text(' ');
    for (t.npcs of values(s.npc)) {
      text(' ');
      if (t.npcs.state === 1 && t.npcs.foods >= 2) {
        t.npcz += 1;
      }
      text(' ');
      if (t.npcs.state === 1 && t.npcs.maid === true && t.npcs.dayblock === 5) {
        t.maidz += 1;
      }
      text(' ');
    }
    t.headchef = t.npc.domestic;
    t.headchef += t.npc.domestic;
    t.headchef += t.npc.discipline;
    t.headchef += t.npc.int;
    t.headchef /= 4;
    if (t.npc.domestic <= 29) {
      t.headchef -= 15;
    }
    if (t.npc.girlid === 24 || t.npc.girlid === 212) {
      t.headchef += 15;
    }
    if (t.npc.girlid === 19 && t.npc.age >= 18) {
      t.headchef += 15;
    }
    if (t.npc.age >= 40) {
      t.headchef += 5;
    }
    t.headchef = Math.round(t.headchef);
    t.happgain = 0;
    t.flair = 0;
    if (t.headchef <= 19) {
      t.happgain -= 1;
    }
    if (t.headchef >= 50) {
      t.happgain += 1;
      t.flair += 1;
    }
    if (t.headchef >= 75) {
      t.happgain += 1;
      t.flair += 1;
    }
    if (t.headchef >= 110) {
      t.happgain += 2;
      t.flair += 2;
    }
    if (t.npc.aback8 === 12) {
      t.happgain += 2;
    }
    if (s.pantryskill >= 60) {
      t.flair += 1;
    }
    if (s.pantryskill >= 90) {
      t.flair += 1;
    }
    if (s.pantryskill >= 120) {
      t.flair += 1;
    }
    if (s.lux === 0 && t.flair >= 1) {
      t.flair -= 1;
    }
    if (s.lux === 1) {
      t.happgain += 1;
    }
    if (s.lux === 2) {
      t.happgain += 1;
      t.flair += 1;
    }
    if (s.lux === 3) {
      t.happgain += 1;
      t.flair += 2;
    }
    t.maidch = t.maidz;
    t.maidch *= 10;
    t.maidch -= t.npcs;
    if (t.maidch < 0) {
      t.maidpen = true;
      t.happgain -= 1;
      t.flair -= 1;
    }
    if (t.flair < 0) {
      t.flair = 0;
    }
    el('div', { id: 'wrapper2' }, () => {
      html('<h3><center><strong>- HEAD CHEF –</strong></center></h3><hr>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'questright padd70left future tex18px' }, () => {
          html('<strong>Daily income:</strong> None<br><strong>Hours:</strong> Special<br>');
          el('strong', {}, () => {
            text('Chef skill (');
            show(t.girlname, '_girlname');
            text('):');
          });
          text(' ');
          show(t.headchef, '_headchef');
        });
        html(
          '<div class="questleft future tex18px"> <strong>Age:</strong> Any<br> <strong>Risks:</strong>' +
            ' <div class="green">None</div> </div>',
        );
      });
      html(
        '<br>' +
          ' While pantry girls and maids can keep you and your other NPCs properly fed, assigning a skilled chef will add a completely new layer of satisfaction and prominence to the household. <br>' +
          '<br> The level of success depends on ',
      );
      show(t.girlnames, '_girlnames');
      html(
        ' <strong>Chef skill</strong>' +
          ', which is further enhanced by an experienced pantry girl (Domestic 60+) and having at least one maid per every ten household members, which removes Happiness and Flair penalties. <br>' +
          '<br><strong>Flair</strong>' +
          ' is generated by the cooperation between your Pantry girl and Head Chef. This household attribute is used during parties while also acting as an Influence generator (Assignments) based on the level of Luxury (Relish and Drinks). <br>' +
          '<br> If ',
      );
      show(t.girlname, '_girlname');
      text(' is assigned to another day job, except as a follower, ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' effectiveness is decreased by 50%. <br><br>' +
          ' Chef effects are only active on NPCs with Normal or higher Food settings (NPC Menu&gt;Actions). These effects are also heavily dependent on your level of Luxury, which can be set in the <strong>' +
          'Economy and Influence</strong> menu. <br><br><strong>CURRENT EFFICIENCY:</strong><br><strong>' +
          'Assigned:</strong> ',
      );
      if (t.npc.title === 7) {
        html('<div class="green">Yes.</div>');
      } else {
        text('No.');
      }
      html('<br><strong>Class:</strong>  ');
      if (t.headchef <= 19) {
        html('<div class="red">Insufficient!</div>');
        if (t.npc.title === 7) {
          show(t.girlname, '_girlname');
          text(' is currently having');
        } else {
          text(' Assigning ');
          show(t.girlname, '_girlname');
          text(' as a chef would have ');
        }
        text(' a negative impact on your household!');
      }
      text(' ');
      if (t.headchef >= 20 && t.headchef <= 49) {
        text('Minor. ');
        show(t.girlname, '_girlname');
        text(' ');
        if (t.npc.title !== 7) {
          text('would add');
        } else {
          text('has');
        }
        text(' none or very little effect to your household.');
      }
      text(' ');
      if (t.headchef >= 50 && t.headchef <= 74) {
        html('<div class="green">Noticeable.</div>');
        show(t.girlname, '_girlname');
        text(' ');
        if (t.npc.title !== 7) {
          text('would add');
        } else {
          text('adds');
        }
        text(' a consistent atmosphere of heartiness to your household.');
      }
      text(' ');
      if (t.headchef >= 75 && t.headchef <= 109) {
        html('<div class="green">Significant!</div>');
        show(t.girlname, '_girlname');
        text(' ');
        if (t.npc.title !== 7) {
          text('would add');
        } else {
          text('adds');
        }
        text(' a consistent atmosphere of luxury to your household.');
      }
      text(' ');
      if (t.headchef >= 110) {
        html('<div class="green">Imperial!</div>');
        show(t.girlname, '_girlname');
        text(' ');
        if (t.npc.title !== 7) {
          text('would add');
        } else {
          text('adds');
        }
        text(' a spheremasterian atmosphere of luxury to your household.');
      }
      html('<br><strong>Flair:</strong> +');
      show(t.flair, '_flair');
      html('.<br><strong>Luxury setting:</strong> ');
      if (s.lux === 0) {
        text('None (x0.75)');
      } else if (s.lux === 1) {
        text('Good');
      } else if (s.lux === 2) {
        text('Extravagant (x1.25)');
      } else {
        text('Imperial (x2)');
      }
      html('. <br><strong>Serving:</strong> ');
      show(t.npcz, '_npcz');
      text(' ');
      el('strong', {}, () => {
        text('(Happiness ');
        if (t.happgain >= 0) {
          text('+');
        }
        show(t.happgain, '_happgain');
        text('/day)');
      });
      html('.<br><strong>Maids:</strong> ');
      if (t.maidpen === true) {
        el('div', { class: 'red' }, () => {
          show(t.maidz, '_maidz');
        });
      } else {
        el('div', { class: 'green' }, () => {
          show(t.maidz, '_maidz');
          text('.');
        });
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 250) {
    t.space = t.npc.int;
    t.space += t.npc.tech;
    t.space *= 0.5;
    t.space = Math.round(t.space);
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3><strong>- SPACE PILOT -</strong></h3></center><hr>' +
          " This NPC knows how to start and fly a space ship, if you'd ever lay your hands on one of those legendary vessels. ",
      );
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(
        ' expertise includes everything from navigating a smaller shuttle up to blasting away with a 1,000-feet long space corvette. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.girlnames, '_girlnames');
        text(' Piloting skill:');
      });
      text(' ');
      show(t.space, '_space');
      text('. ');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 251) {
    html(
      ' If I take out the infamous warlord known as "Ryker Holmes" outside Darkmere, Lt. Skye agreed to lower her salary down to $200 per day. <br>' +
        '<br> I need to have Lt. Skye as a follower throughout this quest! ',
    );
  }
  text(' ');
  if (s.tutorial === 252) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3><strong>- LIBERATED -</strong></h3></center><hr>');
      t.slavemercs = 0;
      for (t.slc of values(s.npc)) {
        text(' ');
        if (
          t.slc.status <= 2 &&
          t.slc.girlid <= 99 &&
          t.slc.girlid !== 55 &&
          t.slc.girlid !== 45 &&
          (t.slc.ostatus === 4 || t.slc.ostatus === 5)
        ) {
          text(' ');
          t.slavemercs += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      show(t.girlnames, '_girlnames');
      text(' identity as a paragon was shaped by ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' struggles for liberation under the corrupt systems of Ikaanos. <br><br><strong>EFFECTS:</strong>');
      el('ul', {}, () => {
        el('li', {}, () => {
          html('<strong>Assassination tactics (Paragon/Wife Only):</strong> ');
          show(t.girlname, '_girlname');
          text(' does +30 damage on ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(
            ' first turn and deals +100 bonus damage to enemies <em>if</em>' +
              ' their current Health is ≤ 150 and ≤ 25% of their maximum health.',
          );
        });
        el('li', {}, () => {
          html('<strong>Awareness:</strong> ');
          show(t.girlname, '_girlname');
          text(' is resistant to manipulation and is notoriously difficult to corrupt completely. ');
          if (t.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          text(' Corruption decreases by 1-2 points per day if Corruption is 50+. ');
          if (t.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          text(' Happiness is also capped at Normal if your Household Corruption is 100+.');
        });
        el('li', {}, () => {
          el('strong', {}, () => {
            text(' Distrust');
            if (t.npc.willpower >= 1 && t.npc.likesadist <= 89) {
              text(' (');
              if (
                t.npc.traitdistrust >= 3 ||
                t.npc.willpower <= 14 ||
                t.npc.likesadist >= 70 ||
                s.quest_aria >= 99 ||
                t.slavemercs >= 4 ||
                s.vallaspris === true
              ) {
                html('<div class="red">ACTIVE</div>');
              } else {
                html('<div class="green">INACTIVE</div>');
              }
              text(')');
            }
            text(':');
          });
          text(' ');
          show(t.girlname, '_girlname');
          text(' will keep ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' distance (-5 Affection/day, down to Amiable) if any of the following is true:');
        });
        el('ul', {}, () => {
          el('li', {}, () => {
            if (t.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            text(' Willpower is below 25.');
          });
          el('li', {}, () => {
            if (t.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            text(' Corruption is 70+.');
          });
          el('li', {}, () => {
            text('You have imprisoned or attempted to imprison ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text('.');
          });
          html(
            '<li>She distrusts you after The Orient dinner.</li><li>' +
              'You have sold Aria Bianchi to the Mastersphere.</li><li>' +
              'You have enslaved 4+ Mercenaries or Paragons.</li>',
          );
        });
      });
      text(' This trait becomes dormant if ');
      show(t.girlnames, '_girlnames');
      text(' WILLPOWER drops to 0 or if ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' Corruption reaches 90+. ');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 253) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3><strong>- UNBREAKABLE -</strong></h3></center><hr>');
      show(t.girlname, '_girlname');
      text("'s has the spirit of a Red Tide Monk. ");
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(' mind is exceptionally hardened, making any long-term attempts at lowering ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' WILLPOWER very difficult. <br><br><strong>EFFECTS</strong><br>' +
          ' • An 80% chance to increase WILLPOWER by 2-4 points per day if ',
      );
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' WILLPOWER is below 60. <br><br> If ');
      show(s.girlnames, '$girlnames');
      text(" WILLPOWER drops to 24 or less, this trait's value is decreased by one point per day. ");
      if (t.npc.girlid === 11) {
        html('<br><br><strong>Aria:</strong> ');
        el('em', {}, () => {
          text('The rebellion burns inside me like a nuclear fire. ');
          if (t.npc.masterlove <= 19) {
            text('I will never allow you to break my spirit.');
          }
        });
        text(' ');
      }
      html('<br><br>');
      el('center', {}, () => {
        html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
        el('div', { class: 'padd70right' }, () => {
          el('meter', { class: 'traitmeter left', value: String(t.npc.traitun), min: '0', max: '100' });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 254) {
    html(
      '<div id="wrapper2"> <center><h2><strong>ARAWA TATTOOS</strong></h2></center> <hr>' +
        ' "The Arawas" are a series of tattoos traditionally used by tribalists in the Beryll-Tarnasok-Libeer belt to signal various states of maturity and adulthood. <br>' +
        '<br>' +
        ' Most tribalists get their first tattoos around the age of 13, usually on one of their legs, with additional tattoos on other body parts up until the age of 18 or 19.  <br>' +
        '<br>' +
        ' "The Arawas" are influenced by celtic art, a myriad of New Age symbols and the classic tribal tattoos that were popular the 1990s and 2100s. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 255) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3><strong>- BERSERKER -</strong></h3></center><hr>');
      show(t.girlname, '_girlname');
      text(' fights with an unmatched amount of ferociousness. ');
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(
        ' combat style is easy to dodge if facing a skilled opponent, however.   <br><br><strong>' +
          'EFFECTS:</strong>',
      );
      el('ul', {}, () => {
        html('<li>An extra melee damage dice (0-20).</li>');
        el('li', {}, () => {
          show(t.girlnames, '_girlnames');
          text(' melee combat attacks receive a -25 Chance penalty.');
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 256) {
    el('div', { id: 'wrapper2' }, () => {
      el('center', {}, () => {
        el('h3', {}, () => {
          el('strong', {}, () => {
            text('- ');
            if (t.npc.traitnobi <= 99) {
              text('LOWER NOBILITY');
            } else {
              text('HIGH NOBILITY');
            }
            text(' -');
          });
        });
      });
      html('<hr>');
      if (t.npc.traitnobi <= 99) {
        text(' This NPC belongs, or belonged, to the ruling class of Ikaanos. While ');
        show(t.girlname, '_girlname');
        text(' might not be of the highest noble birth, ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' presence in your household still generates +5 Influence points per day. ');
      } else {
        text(' This NPC belongs, or belonged, to the imperial class of Ikaanos. ');
        if (t.npc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' presence in your household generates +50 Influence points and +3 Palace Rating per day. ');
      }
      text(' ');
      if (t.npc.status <= 2) {
        html('<br><br> Selling this NPC at a Slave Market adds a ');
        if (t.npc.traitnobi >= 100) {
          text('350%');
        } else {
          text('200%');
        }
        text(' modifier to ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' estimated Sell Value. ');
      }
      text(' ');
      if (t.npc.status === 5 && t.npc.traitnobi >= 100) {
        html("<br><br> Since this NPC's status is <strong>Paragon</strong>, ");
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' requires extra privileges that have the following effects: ');
        el('ul', {}, () => {
          html(
            '<li><strong>Sleep accommodation "The Dorms":</strong>' +
              ' -5 Affection per day (down to Unfriendly) and +1 Anger per day.</li><li><strong>' +
              'Sleep accommodation "Private Room" (Not Maxed):</strong>' +
              ' -2 Affection per day (down to Uninterested).</li>',
          );
          el('li', {}, () => {
            html(
              '<strong>Jobs <em>other</em> than Herald, Captain, Accountant, Teacher and Educator:</strong>' +
                ' -3 Affection per day (down to Uninterested). No penalties applied if ',
            );
            show(t.girlname, '_girlname');
            text(' is Unemployed or a Follower.');
          });
          html('<li><strong>Job termination risk:</strong> +5, <em>if</em> Affection drops to Uninterested.</li>');
        });
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 257) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3><strong>- STATESMAN -</strong></h3></center><hr>');
      show(t.girlname, '_girlname');
      text(' is a paragon in the spheres of accounting, business affairs and state-wide undertakings. ');
      if (t.npc.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(
        ' presence in your household generates +5 Influence points per day. <br><br>' +
          'This NPC also starts with an insanely high Administration skill.  <br><br>',
      );
      if (t.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text(' also increases income from Republic Standing by 5% if assigned as an Accountant and if ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' Affection is Neutral+.  ');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 258) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3><strong>- DEADLY ENEMY -</strong></h3></center><hr>' +
          ' This NPC holds a particular grudge against you. For as long as this trait is active, the following effects are true: <br>' +
          '<ul> <li>-5 Affection/day (down to a minimum of 10).</li>  <li>' +
          '+1 Anger/day (to a maximum of 20).</li>  </ul>' +
          ' The Deadly Enemy Trait Value deteriorates naturally by one point per day. <br><br> If ',
      );
      show(s.girlnames, '$girlnames');
      text(' WILLPOWER is below 5, or if ');
      if (t.sex === 0) {
        text("she's");
      } else {
        text("he's");
      }
      html(' Mentally Challenged, the trait deterioration is -2/day instead.  <br><br><br>');
      el('center', {}, () => {
        html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
        el('div', { class: 'padd70right' }, () => {
          el('meter', { class: 'traitmeter left', value: String(t.traitdead), min: '0', max: '100' });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 259) {
    if (t.read === 1) {
      t.traitname = 'HONORARY MARSHAL';
    }
    if (t.read === 2) {
      t.traitname = 'STATE ACADEMIST';
    }
    if (t.read === 3) {
      t.traitname = 'ABOVE THE LAW';
    }
    el('div', { id: 'wrapper2' }, () => {
      el('center', {}, () => {
        el('h3', {}, () => {
          el('strong', {}, () => {
            show(t.traitname, '_traitname');
          });
        });
      });
      html('<hr>');
      if (t.read === 1) {
        text(
          ' You enjoy the same benefits as the Marshal of Ikaanos, Ezra Waylen, but without the responsibility and twelve-hour shifts, seven days a week. ',
        );
      }
      text(' ');
      if (t.read === 2) {
        text(
          " You're appointed an honorary professor of The Academy and enjoy a great boost to daily lecture incomes thanks to your fame – as long as you're assigned as a professor. ",
        );
      }
      text(' ');
      if (t.read === 3) {
        text(
          " You're exempt from paying taxes and receive a shady (but completely safe!) Retainer income directly from the republic treasury.  ",
        );
      }
      html('<br><br><strong>EFFECTS:</strong>');
      el('ul', {}, () => {
        if (t.read === 1) {
          html(
            '<li>' +
              "Ammo pack trait (MC). This trait costs the republic a random amount of cash (up to $2,000) per day and becomes inactive if the republic's Control falls below 10 or if the republic's cash is less than $5,000,000.</li>" +
              '<li>+100 Influence/day.</li>',
          );
        }
        text(' ');
        if (t.read === 2) {
          html('<li>+$400 in lecture incomes (The Academy).</li><li>+50 Influence/day.</li>');
        }
        text(' ');
        if (t.read === 3) {
          html('<li>Tax is reduced to $0.</li><li>Retainer: +$100/day.</li>');
        }
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 260) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3><strong>- EMOTIONALLY DETACHED -</strong></h3></center><hr>' +
          " It's very hard to get this NPC to like you, at least on a higher level, due to something that has happened earlier in ",
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(" life. <br><br> There's a 3% chance to decrease the Detached trait (-1/day) if ");
      show(t.girlnames, '_girlnames');
      text(' Happiness is 80+ and if ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' Affection is Neutral+. <br><br><strong>EFFECTS</strong><br>' +
          ' Suffers a -5 Affection/day penalty (down to Amiable). <br><br>',
      );
      el('center', {}, () => {
        html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
        el('div', { class: 'padd70right' }, () => {
          el('meter', { class: 'traitmeter left', value: String(t.traitemo), min: '50', max: '100' });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 261) {
    html(
      '<div id="wrapper2"> <center><h3><strong>- WARRIOR OF IKAANOS -</strong></h3></center> <hr>' +
        ' Aria Bianchi has slain Mordecai Adler in combat. This historic feat generates a lot of respect from other independent factions. <br>' +
        '<br> <strong>EFFECTS:</strong><br> <ul> <li><strong>Krigsveteran:</strong>' +
        " There's 25% chance/day an Aesir warrior joins The Third Republic (+1 soldier, +3 Power value).</li>" +
        '  <li><strong>New Eden Legends:</strong>' +
        ' Merchants from the North are less likely to smuggle or cheat their way through Ikaanian customs, out of respect for the Chancellor. Third Republic tax revenues are increased by 5%.</li>' +
        '  <li><strong>Church disputes:</strong>' +
        " Since Aria has murdered the protector of the church, there's a 5% risk, per day, that Ikaanos' Power Value is decreased by 10 points as long as CTM's Power Value is 7,500+. This effect becomes inactive if Aria's religion is CTM (Devotion 60+).</li>" +
        '  </ul> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 262) {
    text(' ');
    if (s.ionafirst <= 3) {
      text(
        'I should talk to Iona Farley about an investment. Sounds interesting. (Talk > Ask something >' +
          ' About investment).',
      );
    }
    text(' ');
    if (s.ionafirst >= 4 && s.ionafirst <= 10) {
      text("I've sent Iona off with $25,000 to Myrdalen, where she'll secure a very lucrative investment.");
    }
    text(' ');
    if (s.ionafirst >= 11 && s.ionafirst <= 24) {
      html(
        " I might've got hustled by that bitch Iona! She's nowhere to be seen. I could just take it as a valuable lesson and leave it or start looking for her in Ikaanos' districts (Investigate Area &gt; Search for Iona). <br>" +
          '<br> Iona will be permanently lost in ',
      );
      show(s.ionafirst, '$ionafirst');
      text('/25 days.   ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 263) {
    html(
      '<div id="wrapper2"> <center><h2><strong>- DENGI MARAUDERS -</strong></h2></center> <hr>' +
        ' Dengi Marauders (also called "Dengis", "The Wasteland Raiders" or "Skull bearers") are an ethnic group of First-wavers who originate from the Dengi valley north of The Hakusan Empire. <br>' +
        '<br>' +
        " Dengis are a wild and primitive tribe consisting of approximately 750 adult males and females. They're known for abducting children and women that they either assimilate into their own tribe or use as breeders to water out their abnormality-afflicted genetic pool. Male raiders are also rumored to use an unprecedented savagery when defeating other warriors; chopping off limbs, eating their enemy's heart and decorating their armors with bones, ears and other body parts. <br>" +
        '<br>' +
        ' According to the prominent anthropologist Thomas Eccer, The Dengi tribe originated from a group of "twelve heroes" that were thrown out from the original first-wave settlers around 2135. 300 years of isolation, inbreeding and a fight-for-survival culture have formed the almost inhuman group of people we see today. <br>' +
        '<br>' +
        ' Dengi Marauders are called "The scourge of Hakusan" for a reason, as the sword-wielding Hagui guard patrolling the north borders often come into (hostile) contact with this tribe. <br>' +
        '<br> Dengis south of Prometheus is thankfully a very rare phenomenon. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 264) {
    text(' ');
    if (s.quest_ave === 1) {
      html(
        ' Averil would owe me a great favor if I took out the independent slaver camp on Harrow Island, called <strong>' +
          'Zapin Fields</strong>.  <br><br>' +
          " It's an unpatrolled wasteland so Skyguard won't enforce any penalties if I destroy or take over the place. <br>" +
          '<br> I need to have Averil as a guide (Follower) throughout this quest! ',
      );
    }
    text(' ');
    if (s.quest_ave === 2) {
      text(' I need to take out all the guards before entering the camp! ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 275) {
    text(' ');
    if (s.oldone4 === 4) {
      text("I should check my mail box. Looks like I've received a letter from Professor Wolf.");
    }
    text(' ');
    if (s.oldone4 === 5) {
      html(
        "Professor Wolf wants to meet me at the Golden Dragon restaurant. He's usually there after 6 pm (18:00) most days. <br>" +
          '<br>The Professor also told me to come alone.',
      );
    }
    text(' ');
    if (s.oldone4 === 6) {
      html(
        'Professor Wolf has tasked me with investigating a group of gentlemen that occupies a gathering hall on Pembroke Street, Whitehaven. <br>' +
          '<br> I could also check the census records for a Mr. Reginald Blaylock.  ',
      );
    }
    text(' ');
    if (s.oldone4 === 9) {
      text(" I should immediately investigate the stone and letters I've found. ");
    }
    text(' ');
    if (s.oldone4 === 10) {
      html(
        " I should present my findings to Professor Wolf – he'll be expecting me during the usual hours (after 6 pm) at The Golden Dragon. <br>" +
          '<br> I can also read that strange book I found, "The Kessian Manuscripts" (Library). ',
      );
      for (t.alb of values(s.npc)) {
        text(' ');
        if (t.alb.girlid === 361 && t.alb.state >= 1) {
          text(' ');
          t.albe = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.albe === true) {
        html('<br><br> I could also interrogate the prisoner I caught at Blaylock House.  ');
      }
      text(' ');
    }
    text(' ');
    if (s.oldone4 === 11) {
      html(
        ' I have to decipher those coordinates. I could either: <br><br>' +
          ' Use my Tech Module (Home &gt; Tech Module). Requires lvl. 2+ ',
      );
      if (s.techmod <= 1) {
        el('div', { class: 'red' }, () => {
          text('(Current: ');
          show(s.techmod, '$techmod');
          text(').');
        });
      } else {
        el('div', { class: 'green' }, () => {
          text('(Current: ');
          show(s.techmod, '$techmod');
          text(').');
        });
      }
      html('<br><br> Ask Professor Arkwright ');
      if (s.askedwright === true) {
        html('<div class="red">(Dead!?).</div>');
      } else {
        text('(Whitehaven > Historical Society).');
      }
      text('  ');
    }
    text(' ');
    if (s.oldone4 === 12 || s.oldone4 === 13) {
      html(
        ' I have the coordinates. They point to a remote forest location in Celior (Eryn Hill), roughly 100 miles outside Ikaanos.  <br>' +
          '<br>',
      );
      if (s.oldone4 === 12 || s.askedawolf === undefined) {
        text('I should call on professor Wolf immediately (The Golden Dragon after 6pm or The Academy).');
      } else {
        text(
          "I can't seem to locate Professor Wolf. I hope he's okay. Maybe I should head out toward Eryn Hill as soon as possible (Darkmere >" +
            ' Kahill outpost > Eryn Hill).',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.oldone4 === 14) {
      html(
        " I have found something utterly strange. An unknown, probably alien vessel that must've recently crashed on Raana. <br>" +
          '<br>',
      );
      if (s.oldonedata === undefined) {
        text(
          'I need a portable computer (Redhaven >' +
            " General Store) to extract information from the ship's data protocol.",
        );
      } else {
        text('I have extracted a string of data from the ship. I can use my mainframe at home to decrypt it.');
      }
      html('<br><br> I should also take a closer look at that abandoned camp to the north. ');
    }
    text(' ');
    if (s.oldone4 === 15) {
      html(
        " I've found a camp that I <em>believe</em>" +
          ' belonged to The Void Seekers. One of their members was left behind to guard the camp (and crash site) when the rest returned back to Ikaanos to investigate "data recovered" from the crashed alien vessel. <br>' +
          '<br>',
      );
      if (s.oldonedata === undefined) {
        text(
          'I need a portable computer (Redhaven >' +
            " General Store) to extract information from the ship's data protocol.",
        );
      } else {
        text('I have extracted a string of data from the ship. I can use my mainframe at home to decrypt it.');
      }
      text(' ');
    }
    text(' ');
    if (s.oldone4 === 16) {
      text(
        " I've decrypted the data I've found in Eryn Hill. It doesn’t look alien. The probe buried in Raana's soil was launched from the Biloxi Starport in 2369, according to the data, unless it's not a hoax. The rest of the information is unfortunately corrupted and there's a large segment (455 MB) of scientific ",
      );
      if (s.tech <= 39) {
        text('nonsense');
      } else {
        text('calculations');
      }
      html(' I cannot decipher. <br><br> I need to locate Professor Wolf! ');
      if (s.wolfletter2 === true) {
        html('<strong>There seems to be a new letter in my mailbox.</strong> ');
      }
      text(' ');
    }
    text(' ');
    if (s.oldone4 === 17) {
      text(
        " I've just received a letter from one of Prof. Wolf's students. She wants to meet me at Dajin Gardens – Whitehaven, at eight o' clock tonight. ",
      );
      delete s.wolfletter2;
      text(' ');
    }
    text(' ');
    if (s.oldone4 === 18) {
      html(
        " Aurora, one of professor Wolf's students, observed how some men took him to a door leading into the hilly region of South Redhaven. She must've meant the old river flood control bunker. <br>" +
          '<br> Definitely worth checking out! ',
      );
    }
    text(' ');
    if (s.oldone4 === 19) {
      html(
        " I've located Professor Wolf! Unfortunately, he didn’t want to be rescued as that would raise suspicion from his captors. <br>" +
          '<br> The Void Seekers are holding some form of ritual ',
      );
      if (s.riteday <= 0) {
        text('tonight, around 9 pm');
      } else {
        text('in ');
        show(s.riteday, '$riteday');
        text(' days, after dark');
      }
      html(
        ', at Sentinel Hill in Raven Woods, west of Whitehaven. I must stop them! <br><br>' +
          ' I could also check the Town Hall Archives for information about Sentinel Hill. ',
      );
    }
    text(' ');
    if (s.oldone4 === 22) {
      html(
        "I've dealt with the menace at Sentinel Hill. <br><br>" +
          'I should wait for Professor Wolf to contact me. Everything is still an incomprehensible mess that I hope he can shine some light upon.',
      );
    }
    text(' ');
    if (s.oldone4 === 99) {
      html(
        "I've escaped the menace at Sentinel Hill. <br><br>" +
          "I should wait for Professor Wolf to contact me, if he's still alive. ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 276) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>THE BLAYLOCK STONE</h3></center><hr>');
      image(s.imgpath + 'Stuff/clueblay.jpg');
      html(
        '<br><em>' +
          '"A heavy basalt stone, warm to the touch, with a core glowing like sunlit amber. A strange marking adorns one of its sides, finding no resemblance to any known alphabets in human history."</em>' +
          '<br>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 277) {
    html(
      '<div id="wrapper2"> <div class="written"> Dear Mr. Stockgraine,<br><br>' +
        ' We missed you at our annual meeting last week. I hope everything is well. I must however also express my worry about your current situation especially after you asked me to decipher those coordinates. What on the Moons do you hope to discover out there, in the furthest fringes of the Celior forest? <br>' +
        '<br>' +
        ' I implore you to call on me for a thorough discussion. You can find me at the usual hours up at The Society. I am very worried for you, my friend. <br>' +
        '<br> P. Arkwright </div> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 278) {
    html(
      '<div id="wrapper2"> <center><h2>RUNNING A RANCH</h2></center> <hr>' +
        ' The MC is able to acquire several different land slots that he can use for farming <strong>' +
        'food rations</strong> and <strong>luxury items</strong> or produce <strong>raw meat</strong>.  <br>' +
        '<br> The output from each location depends on a wide variety of factors: <br><br> <strong>' +
        'Area effects</strong><br>' +
        ' The area effect cannot be changed. It adds a multiplier to the output based on soil fertility, geography and climate.  <br>' +
        '<br> <strong>ACCOMMODATIONS</strong><br>' +
        " This factor displays the condition of your workers' facilities. Increasing Accommodations raises maintenance but also worker happiness (and output). <br>" +
        '<br> <li><strong>Bad:</strong>' +
        ' Workers are more or less demoted to ranch slaves. A common dorm room without real beds.</li> <li>' +
        '<strong>Mediocre:</strong>' +
        ' One step above slave barracks. A common dorm room with one bed and one chest per worker. </li> <li>' +
        '<strong>Average:</strong>' +
        ' A common dorm room with comfortable beds, privacy curtains and a nearby entertainment room. </li>' +
        ' <li><strong>Good:</strong>' +
        ' Single rooms for each worker with a comfortable bed, a chest and a closet for clothes. The entertainment room also sports a fully equipped kitchen with a coffee maker. </li>' +
        ' <br> <strong>TRANSPORT</strong><br>' +
        " If you build a transportation network, the output from farming is directly transferred to your inventory. Otherwise you're forced to manually travel to the location in order to harvest its yield. <br>" +
        '<br> <strong>FIELDS</strong><br>' +
        ' A location can have up to four different fields. Fields are used for cattle, farming, tobacco and other resources based on area location and suitability. Upgrading these fields is vital to improving output. <br>' +
        '<br>' +
        ' Upgrade costs for each field are drastically decreased if you have many workers stationed at the location you want to upgrade. <br>' +
        '<br> <strong>WORKERS</strong><br>' +
        " You can assign any NPC to a ranch (as workers), as long as he's either a Convict, Slave or Servant. Assigning NPCs to a ranch works just like donating captives to a faction. This means the NPC is <strong>" +
        'PERMANENTLY</strong>' +
        ' removed from the game and added to the worker pool of the ranch you assign him to. <br><br>' +
        " An NPC's combat prowess, Affection and Anger are added to a ranch's <strong>'Stability</strong>" +
        "' value. Donating newly captured Venomous NPCs is not a good idea unless you've already transferred a lot of loyal NPCs that mitigates the rebellious NPC's effect. <br>" +
        '<br> A ranch can house between 50-150 workers based on location and area effects. <br><br> <strong>' +
        'THE FOREMAN (Ranch Master)</strong><br>' +
        ' You can assign any NPC as Ranch Master. His Discipline, Administration and Gardening are added to the RM Bonus pool, which affects a wide variety of factors such as maintenance and output. A Ranch Master assignment works just like an Arena assignment - no interactions at all until you recall him. <br>' +
        '<br>' +
        ' A Ranch Master has a 15% chance per day to increase his Gardening (cap: 90), a 15% chance to increase Survival (cap: 50) and a 10% chance to increase Administration (cap: 70). <br>' +
        '<br> <strong>STABILITY</strong><br>' +
        " A ranch's Stability value affects overall output and the risk of worker escapes/job terminations. <br>" +
        '<br> <strong>Stability modifiers</strong><br>' +
        ' An assigned NPC worker with WILLPOWER 7+ decreases Stability if: <li>' +
        ' His Affection is Abhorred (-2). </li> <li> His Affection is Despising (-1). </li> <li>' +
        ' His Anger is 5+ (-1). </li> <li> His Anger is 15+ (-2). </li> <li>' +
        ' His Affection is Despising and "He" is actually a guy (-1). </li> <li>' +
        ' His Affection is Despising and his ranged weapon skill is 60+ (-2). </li> <li>' +
        ' His Affection is Despising and his melee weapon skill is 60+ (-2). </li> <li>' +
        ' His Affection is Despising and his body type is Muscular+ (-2). </li> <br>' +
        ' An NPC that is Uninterested+ with an Anger below 2, increases Stability if: <li>' +
        'His Ranged weapon skill is 50+ (+1). </li> <li>His Ranged weapon skill is 80+ (+2). </li> <li>' +
        'His Melee weapon skill is 50+ (+1). </li> <li>His Melee weapon skill is 80+ (+2). </li> <li>' +
        'His Affection is Loving+ (+2). </li> <br>' +
        ' The Stability factor (+/-) itself is then further modified by the number of workers. <br><br>' +
        ' <strong>Stability effects</strong> <li><strong>Stability 4 or less:</strong>' +
        ' A daily 20% escape chance (-1 worker). </li> <li><strong>Stability 9 or less:</strong>' +
        ' A daily 5% escape chance (-1 worker). </li> <li><strong>Stability 50+:</strong> Yield +5%.</li>' +
        ' <li><strong>Stability 80+:</strong> Yield +15%.</li> <br>' +
        ' A successful escape always increases Stability by one point. <br><br>' +
        ' Accommodations add an additional modifier for escape chances. <li><strong>Bad:</strong> +20%.</li>' +
        ' <li><strong>Good:</strong> -20%</li> <br> <strong>EVENTS</strong><br>' +
        ' Many political events (Alien vermin, etc) can directly affect your ranches by lowering field levels or depleting silo storage. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 279) {
    html(
      '<div id="wrapper2"> <center><h3> LECTURERS QUESTIONED IN MACABRE DISAPPEARANCE </h3></center> <hr>' +
        ' Lc. Reginald Blaylock and Lc. Thomas Bridgewater were apprehended yesterday following new leads in the horrific disappearance of Oregon Adler, student at Whitehaven Academy. <br>' +
        '<br>' +
        "  It was earlier this month that a guardian found young Mr. Adler's dorm room empty – except for a set of fingers that seemed to have been melted away from their parent hand. In addition to this, there was also evidence that someone had lit a small but very intense fire in the middle of the room, which strongly supports the theory revealed last week by our SGPD source that Adler was involved in a rebel terrorist cell. <br>" +
        '<br>' +
        ' Oregon Adler has yet to be found as we enter the third week of his disappearance. Lc. Blaylock and Lc. Bridgewater are believed to be figureheads in a religious CTM-themed gathering that also involved Mr. Adler and a few other students. <br>' +
        ' </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 280) {
    html(
      '<div id="wrapper2"> <center><h3>- THE LEGEND OF SENTINEL HILL -</h3></center> <hr>' +
        ' One of Ikaanos\' most interesting locations, especially for historians and anthropologists, is Sentinel Hill, or the "Mound of The Whispering One" as it\'s called according to legend. Sentinel Hill is part of Raven Woods, a park located in the Whitehaven district. <br>' +
        '<br>' +
        ' The hill, believed to have been erected by the Modesto tribe around 2150 on top of an inactive hydrothermal spring, was a thriving spiritual center when The Second Wave landed on Raana in 2230. The Modesto Tribe was one of the <em>' +
        'first contacts</em>' +
        ' and many of its members joined the second wave in building what today is Ikaanos.   <br><br>' +
        ' Not all members of Modesto were happy seeing their sacred grounds getting eaten by farmsteads and modern communities, however. There were several violent incidents during the late 2240s that eventually lead to the closure of Sentinel Hill\'s interior – supposedly a vast temple complex with corridors leading down through the wells of "limitless depths". <br>' +
        '<br>' +
        " Many religious experts believe that Sentinel Hill was the birthplace of The Cult of The Elder, acting as an important communication node between devotees and their god. Sentinel Hill does receive its share of cultist pilgrims but nowadays the temples of New Eden far outshine the jagged rocks of Whitehaven's green neighbor. </div>",
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 281) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- SIBLING -</h3></center><hr>');
      show(t.girlname, '_girlname');
      text(' shares an unbreakable bond with a sibling  (');
      if (t.girlid === 1) {
        text('Tori) ');
      } else if (t.girlid === 42) {
        text('Lovisa) ');
      } else if (t.girlid === 18) {
        text('Loden) ');
      } else if (t.girlid === 19) {
        text('Laika) ');
      }
      text(' that may either hamper or boost ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' general well-being and efficiency in your household. <br><br>' +
          " If both siblings have a Happiness of 10+, are unbonded, conscious and not assigned to a remote location, they'll naturally bump up each other's Happiness to 70. <br>" +
          '<br><strong>EFFECTS</strong><br><div class="tex14px"> <li><strong>Sibling is <em>Imprisoned</em>' +
          ':</strong> -2 Affection per day (down to Unfriendly). -20 Escape risk.</li> <li><strong>' +
          'Sibling is in <em>Bondage</em> (Corruption below 30):</strong>' +
          ' -2 Affection and +1 Anger per day. -20 Escape risk.</li> <li><strong>Sibling is <em>Dead</em>' +
          ":</strong> -5 Happiness/day (Min: 15).</li> <li><strong>Sibling's Anger is 5+:</strong>" +
          " +1 Anger/day (Cap: 5).</li> <li><strong>Sibling's Happiness is 9 or less:</strong>" +
          " -1 Happiness/day (min: 25).</li> <li><strong>Sibling's Affection is Despising or worse:</strong>" +
          " -2 Affection/day (down to Despising).</li> <li><strong>Sibling's Affection is Loving+:</strong>" +
          ' +1 Affection/day (Cap: Amiable).</li> </div>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 282) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- NATURE-LOVER -</h3></center><hr>');
      if (t.npc.traitacti === 100) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          " has an unusually strong connection to Raana's forests and views the ongoing deforestation around Ikaanos as a plague. <br>" +
            '<br><strong>EFFECTS</strong><br>' +
            ' • -2 Affection/day (down to Neutral) if you have any active investments in House Cyker (Standing 15+) or an un-paused sawmill.<br>' +
            ' • -2 Happiness/day (min: 30) if you have three or more workshops in your yard. <br>' +
            ' • +1 Affection/day (up to Amiable) if you have two or more gardens in your yard. <br>' +
            " • +1 Happiness/day (cap: 50), +1 Affection/day (up to Amiable) and +8 to all training rolls if Lush Grove hasn't been demolished. <br>",
        );
        if (s.willpower <= 14) {
          html('• <div class="red">TRAIT IS CURRENTLY INACTIVE (Requires WILLPOWER 15+)!</div><br>');
        }
        text('   ');
        if (t.npc.girlid === 42) {
          html(
            '<br><strong>Tori:</strong> <em>' +
              "Seeing the destruction left by Mr. Robert's mechanized forest harvesters filled me with such hatred. Are we humans really worth our place on Raana?</em>",
          );
        }
        text(' ');
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 283) {
    text(' ');
    if (s.quest_tori === 3) {
      text(
        "Finding Lovisa's and Tori's parents will be difficult. I can probably ask at The Town Hall. They must have a record of Mr. Robert's seized domains somewhere.",
      );
    }
    text(' ');
    if (s.quest_tori === 4) {
      if (s.mcpower >= 25) {
        text("I need to collect $10,000 in order to purchase Mr. and Mrs. Helm's slave contracts.");
      } else {
        text(
          "I'm not influential enough to persuade the high-magistrate to sign over Mr. and Mrs. Helm without going through the official slave market channels.",
        );
      }
    }
    text(' ');
    if (s.quest_tori >= 5 && s.quest_tori <= 10) {
      text(
        " I'll have to wait for about a week before Mr. and Mrs. Helm becomes available in the Kymanto slave holding facility. ",
      );
    }
    text(' ');
    if (s.quest_tori >= 11 && s.quest_tori <= 12) {
      html(
        ' I\'ve received word that Mr. and Mrs. Helm have arrived at the Kymanto slave holding facility ("Available transfers"). I can collect them any time. <br>' +
          '<br><strong>Note!</strong>' +
          ' To conclude this acquisition quest, you have to add both of them to your household and have Tori and Lovisa present, neither being jailed or in an ongoing bondage session. ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 284) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- DOCILE -</h3></center><hr>');
      show(t.girlname, '_girlname');
      html(
        " is a very lenient and careful man who doesn’t make much noise. He's used to being told what to do and does most things without complaint. <br>" +
          '<br><strong>EFFECTS</strong><br><div class="tex14px"> <li>' +
          '-1 WILLPOWER/day (down to a minimum of 60). </li> <li>x2 Anger recovery.</li> <li>' +
          '-10 Escape risk.</li> </div><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('(Quiet voice) ');
        if (t.npc.girlid === 362 && s.npc.av1.state >= 1 && s.npc.av42.state >= 1) {
          text(' ');
          if (
            s.npc.av1.happiness <= 9 ||
            s.npc.av1.masterlove <= 14 ||
            s.npc.av42.happiness <= 9 ||
            s.npc.av42.masterlove <= 14
          ) {
            text(
              " I don’t ask for much but please… You have to take better care of my family. Sir, this isn’t a warning. Just a strong complaint that things are not as I'd wish them. ",
            );
          } else {
            text(
              " I'm very grateful that you're taking care of my daughters, Sir. Catering to their well-being is the only thing I'll ever ask of you. ",
            );
            if (s.npc.av1.bondage >= 1 || s.npc.av42.bondage >= 1) {
              text(
                "Could you please… allow me to go and check the basement before bedtime? I really need to see that everything's okay down there.",
              );
            }
            text(' ');
          }
          text(' ');
        } else if (t.npc.girlid === 31) {
          text(" Always ready, boss. I hope you're happy with my work. ");
        } else {
          text(' You want me to clear the roof of dungah moss before evening? Absolutely, Sir. No problem at all.');
        }
        text(' ');
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 285) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- RELATIONSHIP -</h3></center><hr>');
      for (t.rela of values(s.npc)) {
        text(' ');
        if (t.rela.traitrela >= 1 && t.rela.traitrela === t.npc.girlid) {
          t.relaname = t.rela.girlname;
          t.relwill = t.rela.willpower;
          t.relasex = t.rela.sex;
        }
        text(' ');
      }
      text('  ');
      if (t.npc.girlid === 214) {
        t.relaname = 'Gregory';
      }
      text(' ');
      if (t.npc.girlid === 362) {
        t.relaname = 'Valeria';
      }
      text(' ');
      show(t.girlname, '_girlname');
      text(' is in a ');
      if (t.npc.sex === 0 && t.relasex === 0) {
        text('lesbian');
      } else {
        text('serious');
      }
      text(' relationship with ');
      show(t.relaname, '_relaname');
      text(' and has a strong emotional bond with ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' partner.  <br><br><strong>EFFECTS</strong><br>');
      el('div', { class: 'tex14px' }, () => {
        el('ul', {}, () => {
          if (t.sex === 0) {
            html(
              '<li>-100 persuasion penalty (Suggest sex, Makeout, Bondage). </li><li>' +
                '-7 Affection/day (down to Friendly).</li>',
            );
          }
          el('li', {}, () => {
            text('-2 Affection/day (down to Despising) if ');
            show(t.relaname, '_relaname');
            text("'s Affection is Despising or worse.");
          });
          el('li', {}, () => {
            text('-120 Affection and +30 Anger if you would execute ');
            show(t.relaname, '_relaname');
            text('.');
          });
          el('li', {}, () => {
            text('-3 Happiness/day (down to a minimum of 10) if ');
            show(t.relaname, '_relaname');
            text(' is dead.');
          });
          el('li', {}, () => {
            if (t.relwill > t.npc.willpower) {
              text(' ');
              show(t.girlname, '_girlname');
              html(' is <div class="red">submissive</div> toward ');
              show(t.relaname, '_relaname');
              text('. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' will modify (15% chance/day) ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' Happiness, Kindness, Corruption and Discipline until they reach the same values as ');
              show(t.relaname, '_relaname');
              text("'s.");
            } else if (t.relwill < t.npc.willpower) {
              show(t.girlname, '_girlname');
              html(' is the <div class="green">dominant</div> part in ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' relationship with ');
              show(t.relaname, '_relaname');
              text(", who'll modify (15% chance/day) ");
              if (t.relasex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' Happiness, Corruption and Discipline until they reach the same values as ');
              show(t.girlnames, '_girlnames');
              text('.');
            } else {
              show(t.girlname, '_girlname');
              text(' and  ');
              show(t.relaname, '_relaname');
              text(" consider themselves as equals and will not try to affect each other's attributes.");
            }
          });
        });
      });
      html('<br>');
      if (t.npc.sex === 0) {
        text(' Reaching Affection Loving+ with ');
        show(t.girlname, '_girlname');
        html(
          ' will decrease this trait by five points per day. <br><br> Her Relationship Trait Value is <em>' +
            'however</em> regenerated by one point per day if Affection drops <strong>below</strong> Amiable. ',
        );
      }
      html('<br><br>');
      el('center', {}, () => {
        html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
        el('div', { class: 'padd70right' }, () => {
          el('meter', { class: 'traitmeter left', value: String(t.npc.traitrela2), min: '0', max: '100' });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 286) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- VESTAL COMPLEX -</h3></center><hr> As long as ');
      show(t.girlname, '_girlname');
      html(
        ' remains a virgin (vaginal), she receives the following bonuses: <br><br><li>' +
          '+3 Happiness/day (cap: 75). </li><li>+75 chance acceptance bonus for anal and oral sex.</li><li>' +
          '+15 to all homeschooling rolls.</li>',
      );
      if (s.girlid === 215) {
        html('<li>Unique Occult-themed events might execute during various interaction activities. </li>');
      }
      html('<br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>My womb is a sacred vessel, meant for something greater than what nature has intended.</em>');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 287) {
    text(' ');
    if (s.quest_interro2 === 1) {
      text(" There's an old stash of weapons I could pick up in Imogens' Barrow. ");
    }
    text(' ');
    if (s.quest_interro2 === 2) {
      text(
        " I've been given the coordinates to a smaller cache of Carozza gold that's hidden somewhere in Kasey's Park. ",
      );
    }
    text(' ');
    if (s.quest_interro2 === 3) {
      text(' ');
      show(s.interro_spec, '$interro_spec');
      text(
        " gave me directions to an abandoned building in Watery Eyes, where there's supposedly a trunk filled with cash.  ",
      );
    }
    text(' ');
    if (s.quest_interro2 === 6) {
      text(' ');
      show(s.interro_spec, '$interro_spec');
      text(
        ' gave me directions to an old tree trunk out in the wilds (Darkmere), where something "extremely valuable" is supposedly hidden. ',
      );
    }
    text(' ');
    if (s.quest_interro2 === 7) {
      text(' ');
      show(s.interro_spec, '$interro_spec');
      html(
        ' gave me directions to a hidden camp in Imogen\'s Barrow where a "young girl" is supposedly hiding out. <strong>' +
          'NOTE!</strong> You need an open spot in your household to activate this quest! ',
      );
    }
    html("<br><br><strong>I cannot initiate any new interrogations until I've cleared this task!</strong> ");
  }
  text(' ');
  if (s.tutorial === 288) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- SECRETIVE -</h3></center><hr> This NPC is hiding something. You can try to deduce ');
      show(t.girlnames, '_girlnames');
      html(' secret through the Interact &gt; Interrogation action. <br><br>');
      show(t.girlname, '_girlname');
      text(' will immediately reveal ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' secret when this trait reaches 0.  <br><br>' +
          ' An active Secretive trait decreases Affection with <strong>3 points/day</strong>' +
          ' down to Venomous and increases Anger (up to 7).  <br><br>',
      );
      el('center', {}, () => {
        html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
        el('div', { class: 'padd70right' }, () => {
          el('meter', { class: 'traitmeter left', value: String(t.npc.traitsecret), min: '0', max: '100' });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 289) {
    html(
      '<div id="wrapper2"> <center><h3>- LESLIE WINNIPEG -</h3></center> <hr>' +
        ' Miss Winnipeg is a 20-something music artist living in the Emerald Bay area. Her popularity dwarfs that of other singers thanks to a combination of beautiful looks, a great voice and her "aggressive" manager, Philip Rose. Some of Leslie\'s concerts attract up to 25,000 visitors, which is greater than any show at The Arena.  <br>' +
        '<br>' +
        ' Leslie is known for songs like "My stubborn star", "Leaking Hearts" and "Govinda". She has also performed many covers of old-Earth songs. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 290) {
    html(
      '<div id="wrapper2"> <center><h3>- LUXURIES -</h3></center> <hr>' +
        ' Luxuries can be used to enhance your household in various ways. In addition to a rising Influence bonus (Influence &gt; Luxury spending) based on the number of NPCs, luxuries also affect: <br>' +
        '<br> <strong>LEVEL I (GOOD)</strong> <ul> <li>' +
        '+1 Happiness/day per NPC with Food setting Normal+ (cap: 60).</li> <li>' +
        '+1 Affection/day (see below, cap: Friendly).</li> </ul> <strong>LEVEL II (EXTRAVAGANT)</strong> <ul>' +
        ' <li>+1 Happiness/day per NPC with Food setting Normal+ (cap: 80).</li> <li>+1 Flair/day.</li> <li>' +
        '+1 Affection/day (see below, cap: Amiable).</li> </ul> <strong>LEVEL III (IMPERIAL)</strong> <ul>' +
        ' <li>+2 Happiness/day per NPC with Food setting Normal+ (cap: 100).</li> <li>+2 Flair per day.</li>' +
        ' <li>+2 Affection/day (see below, cap: Amiable, Loving for Materialistic NPCs).</li> </ul>' +
        ' <div class="tex5px"><br></div> All <strong>Affection increase</strong>' +
        ' chances are 33%, unless City Prosperity is 9 or less or if an NPC is Materialistic (chance: 100%).  </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 291) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h4>- AUTO BUY RATIONS -</h4></center><hr>' +
          ' If this setting is OFF, your household spends food from your current stock (',
      );
      print(setup.formatNumber(s.foodstuff));
      html(
        ') of rations. <br><br>' +
          " If this setting is ON, you'll auto-purchase rations from Redhaven Market once per day, at <strong>" +
          'the current</strong> market food price.  <br><br><strong>Note</strong>' +
          ' that "today\'s" price is calculated at Midnight/Conclude day and is therefore not included in current expenditures. <br>' +
          '<br>' +
          ' If you have insufficient funds, food is purchased and distributed in MC &gt; AV-order until you run out of cash. ',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 292) {
    text(' ');
    if (s.quest_clea === 2 || s.quest_clea === 3) {
      text(' Clea Vallas said I could meet her ');
      if (s.quest_clea >= 3) {
        text('any day');
      } else {
        text('tomorrow');
      }
      text(' at The Orient, between 5pm and 8pm. ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 293) {
    text(' ');
    if (s.quest_black === 1) {
      html(
        "I might be able to track down the whereabouts of Mr. Sunderland's family at Town Hall. If I can get a word with the magistrate. <br>" +
          '<br>' +
          ' Having Connor as an assigned follower at the Town Hall could either help or thwart my attempts at locating his family. ',
      );
    }
    text(' ');
    if (s.quest_black === 2) {
      html(
        " That was easy. I have the address. They've been under our nose this whole time. Major Johnny Templin lives at 3rd main street, in one of the large mansions facing The Arena in Crystal Hills. <br>" +
          '<br> I <strong>should not</strong>' +
          ' have Connor assigned as a Follower when interacting with that household. ',
      );
    }
    text(' ');
    if (s.quest_black === 3) {
      text(
        " I've talked to major Templin. He'll trade Mrs. Sunderland and Celeste Sunderland for 30 automatic rifles.  ",
      );
    }
    text(' ');
    if (s.quest_black === 4) {
      html(
        ' I have procured the slave documents for Mrs. Sunderland and Celeste. I can fetch them anytime at Templin House in Crystal Heights. <br>' +
          '<br> You have to add both girls to your household in order to progress this quest! ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 294) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- UNDYING LOYALTY -</h3></center><hr>');
      show(t.girlname, '_girlname');
      html(
        ' holds a profound loyalty toward you because of a special deed or other event. <br><br><strong>' +
          'EFFECTS:</strong><br><li>-25 Escape/Dismiss risk.</li><li>' +
          'Minimal Affection loss due to unpaid salaries (max -2/day).</li><li>' +
          '+1 Affection/day (up to Loving).</li><li>' +
          '+15 combat damage (ranged/melee) if your Health drops below 50.</li>',
      );
      if (t.npc.girlid === 23) {
        html(
          '<br>' +
            "This trait becomes dormant if you conquer Erica Sunderland's Affection, if you dismiss/kill Erica Sunderland or if you dismiss/kill Celeste Sunderland.",
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 295) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h4>- S.W.G. INSTALLATIONS -</h4></center><hr><strong>Case file:</strong> 5562-2B<br>' +
          '<strong>Sp. Investigator:</strong> Lt. Lemar Brooks<br><br>' +
          ' The Sanguin Wernadskiy Group came to Raana in 2251 through their proxies on Atlantica, where they quickly became one of the leading tech companies in the security and wireless transmission departments. <br>' +
          '<br>' +
          " While their brand is still well-known among the scientists of House Teresto and The Academy, few traces of their hegemony remain in Ikaanos today. I've been tasked with categorizing and investigating any known remaining tech-labs, installations or other points of interests left by SWG, and propose any necessary actions that could benefit the republic. <br>" +
          '<br><strong>LODMIN TOWER</strong><br><strong>Type:</strong> Radionic transmitter.<br><strong>' +
          'Location:</strong> South Marston Avenue. Gole office complex.<br><strong>Purpose:</strong>' +
          ' Transmitting data through the MVS radiation framework.<br><strong>Potential:</strong>' +
          ' Resource extraction. <br><strong>Threat:</strong> None.<br><strong>Threat type:</strong> None.<br>' +
          '<br><strong>TEMPEST BUILDING</strong><br><strong>Type:</strong>' +
          ' Headquarters (South Ikaanos branch).<br><strong>Location:</strong>' +
          ' Watery Eyes industrial district.<br><strong>Purpose:</strong>' +
          ' Organization, financial and strategic.<br><strong>Potential:</strong>' +
          ' None. Building has been thoroughly scavenged. <br><strong>Threat:</strong> Medium.<br><strong>' +
          'Threat type:</strong> Raiders.<br><br><strong>SWG.R22</strong><br><strong>Type:</strong>' +
          ' Radionics laboratory. Medium size.<br><strong>Location:</strong>' +
          " Stokke Hills' abandoned assembly plant. Entrance sealed.<br><strong>Purpose:</strong>" +
          ' Transmitting data through the MVS radiation framework.<br><strong>Potential:</strong>' +
          ' None. Threat too high for resource extraction. <br><strong>Threat:</strong> High.<br><strong>' +
          'Threat type:</strong> Radiation.<br><br>',
      );
      if (s.quest_swg === 1) {
        html('<div class="blink_me"><strong>New Census Records unlocked!</strong><br></div>');
        s.quest_swg = 2;
        html('<br>');
      }
      html(
        ' <strong>SWG.R12</strong><br><strong>Type:</strong> Radionics laboratory. Small size.<br><strong>' +
          'Location:</strong>' +
          ' Brokeley street, Westside Heights. Laboratory emptied. Now used as storage facility.<br><strong>' +
          'Purpose:</strong> Transmitting data through the MVS radiation framework.<br><strong>' +
          'Potential:</strong> None.<br><strong>Threat:</strong> None.<br><strong>Threat type:</strong>' +
          ' None (was Radiation).<br><br><strong>VANABIS COMPLEX</strong><br><strong>Type:</strong>' +
          ' Radionics laboratory. Large size.<br><strong>Location:</strong> Watery Eyes industrial complex.<br>' +
          '<strong>Purpose:</strong> Research regarding the MVS radiation framework.<br><strong>' +
          'Potential:</strong> None. Building has been thoroughly scavenged.<br><strong>Threat:</strong>' +
          ' Medium.<br><strong>Threat type:</strong> Raiders, radiation.<br><br>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 296) {
    html(
      '<div id="wrapper2"> <center><h3>- NANITE ILLUMINATION TECH -</h3></center> <hr>' +
        " One of old Earth's wonders is still a very active part of today's Ikaanian society, offering a steady light to the darkness found in simple homes and deep dungeons. <br>" +
        '<br>' +
        ' Nanite lamps became a standardized installation in many homes back in the early 22nd century. With the help of nitrogen, billions of 33X-nanites were able to produce light and an estimated half-life of over 400 years guaranteed light-bringing functionality for centuries.   <br>' +
        '<br>' +
        ' While larger installations started to fail in the mid-2400s, over 90% of all pre-Severance nanite lamps are still burning today.  </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 297) {
    text(' ');
    if (s.quest_swg === 1) {
      text('Maybe I can find something about "SWG.R22" at the Town Hall in Hamilton Square.');
    }
    text(' ');
    if (s.quest_swg === 2) {
      text(
        'I read an interesting article about the Sanguin Wernadskiy Group and their facilities in Ikaanos. A "Lt. Lamar Brooks" did some investigations about this about two decades ago. Maybe I can track him down in the Town Hall\'s census records.',
      );
    }
    text(' ');
    if (s.quest_swg === 3) {
      text("Lamar Brooks is still alive. I've marked his home address in Westside Heights.");
    }
    text(' ');
    if (s.quest_swg === 4) {
      text(
        " Lamar Brooks gave me the exact location of one of SWG.R22's entrances. It's in Stokke Hills, not far from the Drainage pipe.",
      );
    }
    text(' ');
  }
  text('  ');
  if (s.tutorial === 298) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h2>- WESTSIDE ABBEY -</h2></center><hr>' +
          ' You can send off any female NPC to the abbey in Westside Heights if one of these prerequisites are true: <br>' +
          '<br><li>She is either a <strong>convict, slave</strong> or <strong>servant.</strong></li><li>' +
          'She is <strong>family</strong> (daughter, wife).</li><li>Her WILLPOWER is below 20.</li><li>' +
          'She is a catholic with Devotion 60+.</li><br>' +
          " There's no limit to the number of NPCs you can have stationed at the abbey. <br><br><strong>" +
          'EFFECTS:</strong>',
      );
      el('ul', {}, () => {
        html(
          '<li><strong>Increase Discipline (cap: 100):</strong> 10%.</li><li><strong>' +
            'Increase INTELLIGENCE (cap: 60):</strong> 10%.</li><li><strong>' +
            'Increase the Workaholic trait:</strong> 2%.</li><li><strong>Increase Academics (cap: 60):</strong>' +
            ' 15%.</li><li><strong>Increase Gardening (cap: 100):</strong> 15%.</li><li><strong>' +
            'Increase Domestic (cap: 90):</strong> 15%.</li>',
        );
        el('li', {}, () => {
          html('<strong>Increase Administration (cap: 90) (if "Virtuous Herald" is active):</strong> 15%. ');
          if (s.mona_herald >= 1) {
            html('<div class="green">(On!)</div>');
          }
        });
        html('<li><strong>Increase Catholic Devotion (if catholic):</strong> 15%.</li>');
        el('li', {}, () => {
          html('<strong>Conversion chance (if <em>other</em> Devotion is 9 or less): </strong> 1%. ');
          if (s.mona_herald >= 1) {
            html('<div class="green">(+5%).</div>');
          }
        });
        html(
          '<li><strong>' +
            'Increase the Pure trait and decrease the Malevolent trait (if City Corruption is below 40):</strong>' +
            ' 3%.</li>',
        );
        el('li', {}, () => {
          html('<strong>Increase the Vanilla trait (if City Corruption is below 20):</strong> 3%. ');
          if (s.mona_cross >= 1) {
            html('<div class="green">(+25%).</div>');
          }
        });
        el('li', {}, () => {
          html('<strong>Increase the Pure trait (if "Sacred Cross" is active):</strong> 25%. ');
          if (s.mona_cross >= 1) {
            html('<div class="green">(On!)</div>');
          }
        });
        html('<li><strong>Decrease WILLPOWER (minimum: 20):</strong> 5%.</li>');
        el('li', {}, () => {
          html('<strong>Decrease Corruption:</strong> 15%. ');
          if (s.mona_cross >= 1) {
            html('<div class="green">(+15%).</div>');
          }
        });
        html(
          '<li><strong>Decrease Devotion (if not catholic):</strong> 5%.</li><li><strong>' +
            'Increase Devotion (if catholic):</strong> 25%.</li><li><strong>' +
            'Convert to Catholic (if Devotion is below 15):</strong> 5%.</li><li><strong>' +
            'Decrease the Materialistic trait:</strong> 5%.</li>',
        );
      });
      html(
        '<strong>BASE CHANCE MODIFICATIONS:</strong><br><ul> <li><strong>' +
          'Discipline 60+ (skills/attributes only):</strong> +25%</li> <li><strong>' +
          'Catholic Devotion 60+:</strong> +25%</li> <li><strong>Not a catholic:</strong> -10%</li> <li>' +
          '<strong>Not a catholic, with Devotion 60+:</strong> -25%</li> <li><strong>' +
          'Not a catholic, with Devotion 100+:</strong> -50%</li> <li> <strong>' +
          'Standing (Catholic Church) is 30+:</strong> +25%</li>  <li> <strong>' +
          'Standing (Catholic Church) is 60+:</strong> +50%</li>  </ul><br><strong>' +
          'AFFECTION AND HAPPINESS</strong><br>' +
          " Residing at the abbey of Westside Heights involves a strict code of discipline. Living conditions are austere, with burdening work and praying schedules. An NPC's base chances will be affected if she has: <ul>" +
          ' <li><strong>Materialistic Trait:</strong>' +
          ' -2 Happiness/day (down to 20), -2 Affection per day (down to Uninterested).</li> <li><strong>' +
          'WILLPOWER 60+ (and not catholic):</strong>' +
          ' -1 Happiness/day (down to 30), -1 Affection/day (down to Amiable).</li> <li><strong>' +
          'Discipline below 30:</strong> -1 Happiness/day (down to 30).</li> <li><strong>' +
          'Is a catholic with Devotion 60+:</strong> +1 Happiness/day (cap: 100).</li> </ul><br><strong>' +
          "COSTS</strong><br> Placing an NPC at the abbey always costs $95 in signup fees. If you're a <strong>" +
          'Catholic with a Devotion of 100+</strong>, or if your <strong>Standing</strong>' +
          ' with the Catholic church is 50+, the normal upkeep fee ($95/day) is drastically reduced (-50%). ',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 299) {
    html(
      '<div id="wrapper2"> <center><h2>- MINES -</h2></center> <hr>' +
        ' Mines are used for harvesting minerals (copper, silver, gold) and gemstones (emeralds, diamonds and embryl).  <br>' +
        '<br> Available output and extraction rate depends on a wide variety of factors: <br><br> <strong>' +
        'ORE VEINS AND TUNNELS</strong><br>' +
        ' A mine comes with a pre-defined base output of either copper, silver or gold. A mine can contain more than one mineral type. All minerals are finite and a mine will eventually become depleted.  <br>' +
        '<br> Expanding <strong>mining tunnels</strong>' +
        ' will provide access to additional mineral veins and increase output/day by a small degree. <br><br>' +
        ' <strong>ACCOMMODATIONS</strong><br>' +
        " This factor displays the condition of your mine workers' facilities. Increasing Accommodations raises maintenance but also worker happiness (and output). <br>" +
        '<br> <li><strong>Bad:</strong> Workers sleep in a dilapidated barrack without real beds.</li> <li>' +
        '<strong>Poor:</strong> Workers sleep in a simple barrack but enjoy separate beds. </li> <li><strong>' +
        'Average:</strong>' +
        ' A common dorm room with comfortable beds, privacy curtains and a nearby entertainment room. </li>' +
        ' <li><strong>Good:</strong>' +
        ' Single rooms for each worker with a comfortable bed, a chest and a closet for clothes. The entertainment room also sports a fully equipped kitchen with a coffee maker. </li>' +
        ' <br> <strong>PRODUCTION</strong><br>' +
        " A mine's production capacity determines its daily output. Production capacity is calculated by the foreman's skill, number of workers and level of accommodations. <br>" +
        '<br> <strong>ORE</strong><br>' +
        ' A mine produces ore, which can be sold in larger batches at Westside Assembly plant. Ten units of ore equal one unit of pure metal. <br>' +
        '<br> <strong>SMELTER ($150,000)</strong><br>' +
        ' Installing a smelter will automatically convert ore to pure metals that can be sold for a higher price at markets or at other establishments.  <br>' +
        '<br> A smelter also converts any previously mined ore to pure metals. <br><br> <strong>' +
        'WORKERS</strong><br>' +
        " You can assign any NPC to a mine (as workers), as long as he's either a Convict, Slave or Servant. Assigning NPCs to a mine works just like donating captives to a faction. This means the NPC is <strong>" +
        "'PERMANENTLY</strong>" +
        "' removed from the game and added to the worker pool of the mine you assign him to. <br><br>" +
        ' A mine can house a total of 75 workers. <br><br> <strong>SECURITY</strong><br>' +
        " Due to the presence of valuable minerals and gemstones, it's highly recommended that the MC assign <strong>" +
        'guards</strong>' +
        " to his mines. These can be NPCs transferred from the MC's household; they will need Affection Friendly+ and either Ranged combat or Melee combat 40+, and you will lose them as interactable NPCs permanently. Alternatively, you can transfer troops from Fort Sera - but only those in excess of a minimum garrison of 75 troops for the fort.   <br>" +
        '<br>' +
        ' Assigned workers might escape, regardless of their previous Affection and loyalty, due to the extremely harsh conditions in Ikaanian mines. Having at least 5 guards assigned to a mine will minimize escape attempts.  <br>' +
        '<br>' +
        " There's a small risk (Domestic event) that your mine will be targeted by raiders. If raiders are able to deplete your guard pool, they'll also take some of your mined minerals as loot. </div>",
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 300) {
    html(
      '<div class="tex13px">' +
        ' Dengi marauders have been spotted in the outskirts of Ikaanos. I can either leave it to the Space Marines or help our glorious city by attacking dengi enemy POIs.  <br>' +
        '<br>' +
        " Defeating the dengi king in Bela's Marsh, or depleting the dengi warrior count to 50 or lower will immediately end the invasion. <br>" +
        '<br> If Skyguard numbers drop below 250, Ikaanos is destroyed and the <strong>game will end</strong>' +
        '! </div><br><strong>Dengi warriors:</strong> ',
    );
    if (s.dengi_men === undefined) {
      text('0');
    } else {
      print(setup.formatNumber(s.dengi_men));
    }
    html('<br><strong>Skyguard:</strong> ');
    print(setup.formatNumber(s.faction.ikaanos.men));
    text(' ');
  }
  text(' ');
  if (s.tutorial === 301) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- DENGI INVASION -</h3></center><hr> If this setting is <strong>ON</strong>' +
          ', Ikaanos will be the target of a catastrophic Dengi marauder invasion after ',
      );
      action(
        () => {
          print(setup.formatNumber(s.dengi_days));
        },
        () => {
          text(' ');
          if (s.dengi_days === 500) {
            text('500');
          } else {
            text('1,000');
          }
          text(' ');
          s.tutorial = 301;
          if (s.dengi_days === 500) {
            text(' ');
            s.dengi_days = 1000;
            text(' ');
          } else {
            s.dengi_days = 500;
            text(' ');
          }
          text(' ');
          popup('QuestTexts');
        },
      );
      html(
        ' days (20% chance per day). <br><br> Note that the game <strong>will end</strong>' +
          " if the marauders successfully defeat the city's defenses! <br><br>" +
          " You can take an active part in crushing the invasion by either depleting the dengi marauder count or kill the dengi king at Sewo's Bend. ",
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 302) {
    html(
      '<div id="wrapper2"> <center><h2>- SAWMILLS -</h2></center> <hr>' +
        ' Sawmills are used for harvesting wood and produce gunpowder from charcoal.  <br><br>' +
        ' Available output and extraction rate depends on a wide variety of factors: <br><br> <strong>' +
        'LUMBER AVAILABILITY</strong><br>' +
        ' A mill comes with a pre-defined base output of wood. Wood is finite and a mill will eventually become depleted if aggressively logged (se below).  <br>' +
        '<br> Expanding <strong>lumber plots</strong>' +
        ' provides access to additional wood and increase output/day by a small degree. <br><br> <strong>' +
        'ARBORETUM</strong><br>' +
        " Pausing a sawmill's production will automatically enable a forest regrowth framework that you can upgrade and enhance with baneclaw dung. <br>" +
        '<br> <strong>ACCOMMODATIONS</strong><br>' +
        " This factor displays the condition of your mill workers' facilities. Increasing Accommodations raises maintenance but also worker happiness (and output). <br>" +
        ' <ul> <li><strong>Bad:</strong> Workers sleep in a dilapidated barrack without real beds.</li> <li>' +
        '<strong>Poor:</strong> Workers sleep in a simple barrack but enjoy separate beds. </li> <li><strong>' +
        'Average:</strong>' +
        ' A common dorm room with comfortable beds, privacy curtains and a nearby entertainment room. </li>' +
        ' <li><strong>Good:</strong>' +
        ' Single rooms for each worker with a comfortable bed, a chest and a closet for clothes. The entertainment room also sports a fully equipped kitchen with a coffee maker. </li>' +
        ' </ul> <strong>PRODUCTION</strong><br>' +
        " A mill's production capacity determines its daily output. Production capacity is calculated by the foreman's skill, number of workers and level of accommodations. <br>" +
        '<br> <strong>WOOD</strong><br>' +
        ' A mine produces wood, which can be sold in larger batches at Redhaven market, or be used as crafting materials. Wood can also be converted to gunpowder. <br>' +
        '<br> <strong>BURNER</strong><br>' +
        ' Installing a burner will automatically convert 20% of daily harvested wood into gunpowder. <br><br>' +
        ' <strong>WORKERS</strong><br>' +
        " You can assign any NPC to a mill (as workers), as long as he's either a Convict, Slave or Servant. Assigning NPCs to a mill works just like donating captives to a faction. This means the NPC is <strong>" +
        'PERMANENTLY</strong>' +
        ' removed from the game and added to the worker pool of the mill you assign him to. <br><br>' +
        ' A mill can house a total of 75 workers. <br><br> <strong>SECURITY</strong><br>' +
        ' Assigned workers might escape, regardless of their previous Affection and loyalty, due to the conditions and dangers associated with sawmills, such as working hazards and dangerous mega-fauna. Having at least 5 guards assigned to a mill will minimize escape attempts. <br>' +
        '<br> <strong>EFFECTS</strong><br> <ul> <li>' +
        'Depleting the much-needed forests surrounding Ikaanos can have devastating effects. </li> <li>' +
        "There's a 1% daily risk of decreasing City Prosperity by one point (down to 15) if a mill has cut down 50%+ of its available lumber. </li>" +
        ' <li>' +
        'Nature-lovers (trait) suffer a -2/day Affection drop (down to Neutral) as long as you own an un-paused mill. </li>' +
        ' </ul> <br> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 303) {
    el('div', { id: 'wrapper2' }, () => {
      el('center', {}, () => {
        el('h3', {}, () => {
          text('- ');
          if (t.reg === 1) {
            text('PLATOON');
          } else if (t.reg === 2) {
            text('COMPANY');
          } else if (t.reg === 3) {
            text('BATTALION');
          } else {
            text('REGIMENT');
          }
          text(' -');
        });
      });
      html('<hr>');
      if (t.reg === 1) {
        text('Grant enough funds for the republic to muster a platoon of about 50 riflemen. ');
        t.pval = 50;
        text(' ');
        t.pyou = 2;
        text(' ');
        t.pinf = 2000;
        text(' ');
        t.regnumb = s.soldreg_1;
        text(' ');
      } else if (t.reg === 2) {
        text(
          ' Grant enough funds for the republic to build an entire company consisting of 100 riflemen, 20 swordsmen and three heavy machinegun units. ',
        );
        t.pval = 150;
        text(' ');
        t.pyou = 6;
        text(' ');
        t.pinf = 10000;
        text(' ');
        t.regnumb = s.soldreg_2;
        text(' ');
      } else if (t.reg === 3) {
        text(
          ' Give the republic enough funds to build an entire battalion consisting of 250 riflemen, 50 mounted carabineers, 50 swordsmen and ten heavy machinegun units. ',
        );
        t.pval = 600;
        text(' ');
        t.pyou = 12;
        text(' ');
        t.pinf = 50000;
        text(' ');
        t.regnumb = s.soldreg_3;
        text(' ');
      } else {
        text(
          ' Donate enough funds to build a complete regiment consisting of 700 riflemen, 100 mounted carabineers, 100 swordsmen, 15 heavy machinegun units and an entire artillery battery.  ',
        );
        t.pval = 2000;
        text(' ');
        t.pyou = 25;
        text(' ');
        t.pinf = 120000;
        text(' ');
        t.regnumb = s.soldreg_4;
        text(' ');
      }
      html('<br><br><strong>EFFECTS:</strong><br>');
      el('li', {}, () => {
        html('<strong>Power Value (Ikaanos):</strong>');
        el('div', { class: 'green' }, () => {
          text('+');
          print(setup.formatNumber(t.pval));
          text('.');
        });
      });
      el('li', {}, () => {
        html('<strong>Power Value (You):</strong>');
        el('div', { class: 'green' }, () => {
          text('+');
          show(t.pyou, '_pyou');
          text('.');
        });
      });
      el('li', {}, () => {
        html('<strong>Influence (You):</strong>');
        el('div', { class: 'green' }, () => {
          text('+');
          print(setup.formatNumber(t.pinf));
          text('.');
        });
      });
      el('li', {}, () => {
        html('<strong>Established:</strong> ');
        show(t.regnumb, '_regnumb');
        text('.');
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 304) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- THE LESANO CHASM -</h3></center><hr><strong>' +
          'Citation from Harley Wooder\'s book "Ikaanian Farmlands (2486):"</strong><br><br><em>' +
          ' …Bellemme\'s south borders consist of the great Lesano Chasm, also known as "the yellow gorge" by locals. <br>' +
          '<br>' +
          " Its surroundings make for an interesting place, despite the rather hard-worked soil, made up mostly of volcanic rock spewed from the chasm eons ago. The Drenari village offers a traveler food and comfortable lodgings if heading into the heartlands of Elidir, lying roughly one day's walk south of the town of Sanguine. <br>" +
          '<br>' +
          " One could also travel down into The Lesano Chasm from Drenari. Even if almost all of the ravine's borders offer nothing but a stomach-churning 200-yard vertical drop, impossible to descend, there are several stairs cut into the rock, providing a passageway to those with an adventurous spirit.   <br>" +
          '<br>' +
          " I happened to have visited the chasm on two occasions. There's another world down there, jagged and cold, with a darkness that goes between pitch black at night to a bleak twilight during the day. <br>" +
          '<br>' +
          " Still, there are people that thrive in this place; runaway slaves, free-miners, gemstone hunters and other shady eccentrics that seek the chasm's anonymous embrace.  <br>" +
          '<br>' +
          ' In the most untrodden parts of Lesano, you find even odder types of misfits, like the followers of The Yellow Queen, a secretive cult made up of mostly females spending their days dancing naked to alien-like rhythms. <br>' +
          '<br>' +
          " There's also the abandoned Temple of Cydikar, a vast underground construction that'll astonish even the most seasoned mason who'd ever think of visiting its moon-forsaken hallways.   </em>" +
          '<br><br>',
      );
      if (s.quest_book2 === 1) {
        html('<center><strong>JOURNAL UPDATED!</strong></center>');
        s.quest_book2 = 2;
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 305) {
    text(' ');
    if (s.quest_reds === 9) {
      text(
        'The magistrate asked me to take out a wrool cat alpha in the wooded areas known as "The Ishir Valley", lodged between South Redhaven and Raikan. I have the location on my map.',
      );
    }
    text(' ');
    if (s.quest_reds === 10) {
      text(
        "I've taken out the wrool cat alpha living in The Ishir Valley. I should return to South Redhaven and claim my reward.",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 306) {
    t.prescap = s.credit / 100;
    t.prescap = Math.round(t.prescap);
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- FIRST WIFE -</h3></center><hr>' +
          " In the multi-religious cauldron that is Ikaanos, it's common practice for a prominent lord to appoint his First Wife, especially in a household with multiple wives.  <br>" +
          "<br> Appointing a First Wife means that she's considered <strong>your equal</strong>" +
          ', which comes with several benefits if your household is reputable. <br><br><strong>' +
          'EFFECTS (First Wife)</strong><br>',
      );
      el('ul', {}, () => {
        html(
          '<li>WILLPOWER (+1/day, 25% chance, cap: 80).</li><li>Happiness (+1/day, no cap).</li><li>' +
            'Affection (+1/day, no cap).</li>',
        );
        el('li', {}, () => {
          text('Prestige (+1/day, 25% chance, cap: ');
          if (s.credit <= 50000) {
            show(t.prescap, '_prescap');
          } else {
            text('500');
          }
          text(').');
        });
        el('li', {}, () => {
          text(
            'Undying Loyalty trait (+1/day, 50% chance, if Affection is Soulmate+). This trait is instantly removed if you unassign ',
          );
          show(t.girlname, '_girlname');
          text(' as your First Wife.');
        });
        html(
          "<li>+20 Herald skill if First Wife's INTELLIGENCE is 50+ and <em>if your</em>" +
            ' Influence is 10,000+.</li><li>' +
            ' Salary (+$50/day) if First Wife is assigned as a Performer at the Golden Dragon <em>and if</em>' +
            ' your Influence is 10,000+.</li>',
        );
      });
      html(' A First Wife with WILLPOWER 15+ <strong>requires</strong> a Salary that equals your Power Value ($');
      print(setup.formatNumber(s.mcpower));
      html(
        '). If those prerequisites are not met, all her Affection, Happiness, Undying Trait value and Herald skill gains are nullified.  <br>' +
          '<br><strong>EFFECTS (other wives)</strong><br><ul> <li>' +
          'Affection (-1/day, down to Amiable) and Happiness (-2/day, down to 45) if Respect is below 30.</li>' +
          ' </ul>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 307) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- BED PARTNER -</h3></center><hr>' +
          ' Bed Partner is a unique assignment can be applied to any female NPC regardless of status, as long as she meets <em>' +
          'at least one</em> of the following requirements:  <br><ul> <li>Affection Soulmate+.</li> <li>' +
          'Corruption 70+.</li> <li>WILLPOWER below 5.</li> <li>The Nymphomaniac trait.</li> <li>' +
          'Affection Amiable+ <em>and</em> Corruption 60+.</li> </ul>' +
          ' An NPC with Anger 3+ or Affection Despising or worse will not be eligible for this assignment if her WILLPOWER is also 20+.  <br>' +
          '<br>' +
          " An appointed bed partner will automatically serve you sexually at night (Conclude day) as long as she's not away (Arena, Monastery, Colonial Properties), has an ongoing session in the training room or fails to meet the requirements above <em>" +
          'after</em> being assigned.  <br><br><strong>AVAILABLE ACTIONS</strong>',
      );
      el('div', { class: 'row' }, () => {
        html(
          '<div class="resholderbig left"> <div class="left"> <li>Vaginal sex</li> <li>Oral sex</li> <li>' +
            'Anal sex</li> <li>Rough</li> </div> </div>',
        );
        el('div', { class: 'resholder left' }, () => {
          if (s.bedslavef1 === 1) {
            t.pussy = 'ON';
          } else {
            t.pussy = 'OFF';
          }
          if (s.bedslavef2 === 1) {
            t.oral = 'ON';
          } else {
            t.oral = 'OFF';
          }
          if (s.bedslavef3 === 1) {
            t.anal = 'ON';
          } else {
            t.anal = 'OFF';
          }
          if (s.bedslavetype === 1) {
            t.rough = 'ON';
          } else {
            t.rough = 'OFF';
          }
          el('style', {}, () => {
            text(' \t\t.green a.link-internal {color: green;} \t');
          });
          if (s.bedslavef1 === 1) {
            el('div', { class: 'green' }, () => {
              action('ON', () => {
                text(' ');
                s.bedslavef1 = 0;
                text(' ');
                s.tutorial = 307;
                text(' ');
                popup('QuestTexts');
                text(' ');
              });
            });
          } else {
            text(' ');
            action('OFF', () => {
              text(' ');
              s.bedslavef1 = 1;
              text(' ');
              s.tutorial = 307;
              text(' ');
              popup('QuestTexts');
              text(' ');
            });
            text(' ');
          }
          html('<br>');
          if (s.bedslavef2 === 1) {
            el('div', { class: 'green' }, () => {
              action('ON', () => {
                text(' ');
                s.bedslavef2 = 0;
                text(' ');
                s.tutorial = 307;
                text(' ');
                popup('QuestTexts');
                text(' ');
              });
            });
          } else {
            text(' ');
            action('OFF', () => {
              text(' ');
              s.bedslavef2 = 1;
              text(' ');
              s.tutorial = 307;
              text(' ');
              popup('QuestTexts');
              text(' ');
            });
            text(' ');
          }
          html('<br>');
          if (s.bedslavef3 === 1) {
            el('div', { class: 'green' }, () => {
              action('ON', () => {
                text(' ');
                s.bedslavef3 = 0;
                text(' ');
                s.tutorial = 307;
                text(' ');
                popup('QuestTexts');
                text(' ');
              });
            });
          } else {
            text(' ');
            action('OFF', () => {
              text(' ');
              s.bedslavef3 = 1;
              text(' ');
              s.tutorial = 307;
              text(' ');
              popup('QuestTexts');
              text(' ');
            });
            text(' ');
          }
          html('<br>');
          if (s.bedslavetype === 1) {
            el('div', { class: 'green' }, () => {
              action('ON', () => {
                text(' ');
                s.bedslavetype = 0;
                text(' ');
                s.tutorial = 307;
                text(' ');
                popup('QuestTexts');
                text(' ');
              });
            });
          } else {
            text(' ');
            action('OFF', () => {
              text(' ');
              s.bedslavetype = 1;
              text(' ');
              s.tutorial = 307;
              text(' ');
              popup('QuestTexts');
              text(' ');
            });
            text(' ');
          }
        });
        html('<div class="resholder"></div><div class="resholder"></div>');
      });
      html(
        '<br><br><strong>EFFECTS</strong><br><ul> <li>' +
          '33% chance to increase the corresponding sexual skill. All three cap at 90.</li> <li>' +
          'Sexual wear (5-13) that corresponds with the type of sex provided. The "Rough = ON" setting adds an additional 1-4 points of wear.</li>' +
          ' <li>' +
          '+1 Affection (up to Loving) and +1 Happiness (no cap) if either Corruption 60+, Affection Loving+, The Perverted trait or the Nymphomaniac trait is true.</li>' +
          ' <li>' +
          'A 15% chance to increase the corresponding Sexual Disposition (cap: 80) by one point if Affection is Amiable+.</li>' +
          ' <li>' +
          'A 10% chance to increase Corruption by one point per day (cap: 50) if "Rough" is set to ON and the MC\'s Copulation is 50+. That chance is increased to 30% if the MC\'s Copulation is 100+.</li>' +
          ' <li>' +
          '+1 Affection (up to Soulmate, 33% chance) if "Rough" is set to ON and the NPC\'s Corruption is 75+.</li>' +
          ' <li>The MC always wakes up with the "Normal craving" status.</li> </ul>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 308) {
    html(
      '<div id="wrapper2"> <center><h3>- TAVERN WORKER -</h3></center> <hr> <div class="row">' +
        ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> Special<br>' +
        ' <strong>Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
        'Age:</strong> 12+<br> <strong>Status:</strong> Convict, Slave or Servant<br> <strong>Risks:</strong>' +
        ' Medium </div> </div> <br>' +
        ' A tavern worker serves customers, bring in dishes, cook simple food and keep track of orders.  <br>' +
        "<br> The tavern worker's Competence is (CHARISMA + Domestic)/2. It's further modified by: <br>" +
        '<div class="tex8px"><br></div> <li><strong>Malevolent Trait:</strong> -20.</li> <li><strong>' +
        'Discipline below 20:</strong> -20.</li> <li><strong>Discipline 80+:</strong> +20.</li> <li><strong>' +
        'Beauty 80+:</strong> +10.</li> <li><strong>Wearing formal attire:</strong> +5.</li> <br> <strong>' +
        'EFFECTS &amp; RISKS:</strong> <ul> <li><strong>Competence score 40+:</strong> -2 Chaos.</li> <li>' +
        '<strong>WILLPOWER below 1:</strong> +1 Chaos.</li> <li><strong>' +
        'Beauty is 80+ and worker is Female:</strong> +1 Chaos.</li> <li><strong>' +
        'Domestic increase chance:</strong> 16% (cap: 80).</li> <li><strong>' +
        'Discipline increase chance:</strong> 16% (cap: 60).</li> <li><strong>HEALTH (up to -25):</strong>' +
        ' 16% (if City Control is below 30 and no bouncers are present).</li> </ul> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 309) {
    html(
      '<div id="wrapper2"> <center><h3>- BOUNCER -</h3></center> <hr> <div class="row">' +
        ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> Special<br>' +
        ' <strong>Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
        'Age:</strong> 16+<br> <strong>Status:</strong> Any except Paragons<br> <strong>Risks:</strong>' +
        ' <div class="red">High</div> </div> </div> <br>' +
        " A bouncer is a tavern's muscle. He or she resolves fights, protects goldwalkers and reduces general chaos. <br>" +
        "<br> The bouncer's Competence is (STRENGTH + Melee)/2. It's further modified by: <br>" +
        '<div class="tex8px"><br></div> <li><strong>Brawler Trait:</strong> +10.</li> <li><strong>' +
        'Fame 300+:</strong> +20.</li> <li><strong>Discipline below 25:</strong> -20.</li> <li><strong>' +
        'Discipline 80+:</strong> +10.</li> <br> <strong>EFFECTS &amp; RISKS:</strong> <ul> <li><strong>' +
        'Competence score 40+:</strong> -2 Chaos.</li> <li><strong>Competence score 60+:</strong>' +
        ' -3 Chaos.</li> <li><strong>Competence score 80+:</strong> -3 Chaos.</li> <li><strong>' +
        'Melee increase chance:</strong> 16% (cap: 80).</li> <li><strong>Discipline increase chance:</strong>' +
        ' 16% (cap: 60).</li> <li><strong>HEALTH (up to -40):</strong>' +
        ' Random chance (Competence-1D100), modified by City Control (&lt;4/&lt;19/75+/90+) = (+25/+25/-25/-25).</li>' +
        ' </ul> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 310) {
    html(
      '<div id="wrapper2"> <center><h3>- TAVERN PERFORMER -</h3></center> <hr> <div class="row">' +
        ' <div class="questright padd70left future tex18px"> <strong>Daily income:</strong> Special<br>' +
        ' <strong>Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
        'Age:</strong> 16+<br> <strong>Status:</strong> Any<br> <strong>Risks:</strong> <div class="green">' +
        'Low</div> </div> </div> <br>' +
        " Tavern performers take on the role as dancers, singers and comedians. They can potentially add considerably more to the overall tavern score than any other assignment and will boost reputation in various ways – as long as their Competence isn't too awful.  <br>" +
        "<br> The performer's Competence is (CHARISMA + Performance)/2. It's further modified by: <br>" +
        '<div class="tex8px"><br></div> <li><strong>Beauty 85+:</strong> +25.</li> <li><strong>' +
        'Beauty 95+:</strong> +25.</li> <li><strong>Dancing 80+ (if female):</strong> +25.</li> <li><strong>' +
        'Prestige 75+:</strong> +25.</li> <li><strong>Prestige 95+:</strong> +25.</li> <br> <strong>' +
        'EFFECTS &amp; RISKS:</strong> <ul> <li><strong>Chaos:</strong> +5.</li> <li><strong>' +
        'Beauty 85+:</strong> +10 Chaos.</li> <li><strong>Beauty 95+:</strong> +10 Chaos.</li> <li><strong>' +
        'Dancing 80+</strong> (if female): +10 Chaos.</li> <li><strong>Prestige 75+:</strong> +10 Chaos.</li>' +
        ' <li><strong>Prestige 95+:</strong> +10 Chaos.</li> <li><strong>' +
        'Performance increase chance:</strong> 16% (cap: 100).</li> <li><strong>' +
        'Extrovert/Shy traits:</strong> 16%.</li> <li><strong>Prestige:</strong>' +
        ' +1/day (16% chance) if Performance is 75+.</li> </ul> <br> <strong>CHAOS</strong><br>' +
        " At each Conclude Day event, the engine rolls against a Chaos checker (1D100). If accumulated Chaos is greater than the roll, your tavern's reputation is <strong>" +
        'negatively</strong> affected, which lowers its prestige and income.  </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 311) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- BARKEEPER -</h3></center><hr>');
      t.ch = 0;
      t.spool = 0;
      t.spool += t.npc.charisma;
      t.spool += t.npc.int;
      t.spool += t.npc.traitextro;
      t.spool /= 3;
      if (t.npc.girlid === 29) {
        t.spool += 35;
      }
      if (t.npc.girlid === 26) {
        t.spool += 35;
        t.ch += 20;
      }
      if (
        t.npc.girlid === 39 &&
        t.npc.masterlove >= 60 &&
        t.npc.willpower >= 1 &&
        t.npc.likesadist <= 89 &&
        (t.npc.status === 5 || t.npc.status === 10)
      ) {
        t.spool += 35;
        t.ch -= 10;
      }
      if (t.npc.age >= 30) {
        t.spool += 15;
      }
      if (t.npc.age >= 50) {
        t.spool += 15;
      }
      if (t.npc.discipline >= 80) {
        t.spool += 10;
      }
      if (t.npc.discipline <= 19) {
        t.spool -= 10;
      }
      if (t.npc.traitwork >= 75) {
        t.spool += 5;
      }
      if (t.npc.traitperf >= 90) {
        t.spool += 5;
      }
      if (t.npc.warfame >= 50) {
        t.spool += 5;
      }
      if (t.npc.warfame >= 150) {
        t.spool += 5;
      }
      if (t.npc.warfame >= 500) {
        t.spool += 15;
      }
      t.spool = Math.round(t.spool);
      el('div', { class: 'row' }, () => {
        el('div', { class: 'questright padd70left future tex18px' }, () => {
          html('<strong>Daily income:</strong> Special<br><strong>Hours:</strong> 6 p.m. to midnight.<br>');
          el('strong', {}, () => {
            text('Competence (');
            show(t.npc.girlname, '_npc.girlname');
            text('):');
          });
          text(' ');
          show(t.spool, '_spool');
          text('. ');
        });
        html(
          '<div class="questleft future tex18px"> <strong>Age:</strong> 18+<br> <strong>Status:</strong>' +
            ' Any<br> <strong>Risks:</strong> Medium </div>',
        );
      });
      html(
        '<br>' +
          " You need a barkeeper in order to get an active output from a tavern. A barkeeper is the man or woman in charge – making sure to collect money, make reports and keep track of who's allowed in or not. <br>" +
          '<br>' +
          " The barkeeper's Competence is (CHARISMA + INTELLIGENCE + Extroverted Trait)/3. It's further modified by: <br>" +
          '<div class="tex8px"><br></div><li><strong>Age 30+:</strong> +15.</li><li><strong>Age 50+:</strong>' +
          ' +15.</li><li><strong>Fame 50+:</strong> +5.</li><li><strong>Fame 150+:</strong> +5.</li><li>' +
          '<strong>Fame 500+:</strong> +15.</li><li><strong>Discipline below 20:</strong> -10.</li><li><strong>' +
          'Discipline 80+:</strong> +10.</li><li><strong>Perfectionist Trait:</strong> +5.</li><li><strong>' +
          'Workaholic Trait:</strong> +5.</li><li><strong>Character bonus (Doyle):</strong> +35.</li><li>' +
          '<strong>Character bonus (Ansel):</strong> +35, +20 Chaos.</li><li><strong>' +
          'Character bonus (Clea):</strong>' +
          ' +35, -10 Chaos (requires Affection Amiable+ and an active Liberated Trait).</li><br><strong>' +
          'EFFECTS &amp; RISKS:</strong><li><strong>' +
          '[Manipulated income effect] Affection below Amiable and if either Kindness is below 40 or Materialistic trait is true:</strong>' +
          ' -40 (16% chance).  </li><li><strong>Discipline increase chance:</strong> 16% (cap: 100).</li><li>' +
          '<strong>CHARISMA increase chance:</strong> 16% (cap: 90).</li>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 312) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- RAID REPORT -</h3></center><hr>');
      if (s.raidchance >= 1) {
        text("You find the following items after surveying your household's peripheral defenses.");
      } else {
        text("After the smoke from the violent gun fight has cleared, you're able to fully assess your losses:  ");
      }
      html('<br>');
      el('ul', {}, () => {
        if (s.raidchance >= 1) {
          el('li', {}, () => {
            html('<strong>Ammo costs:</strong> -$');
            show(t.cashdec, '_cashdec');
            text('.');
          });
          el('li', {}, () => {
            html('<strong>Bandit faction (fighters):</strong> -');
            show(s.weatherroll, '$weatherroll');
            text('.');
          });
          html('<div class="tex5px"><br></div>');
          if (s.weatherroll >= 3) {
            text(' ');
            if (s.raiderstr <= 10) {
              html(
                '<li><strong>Pistols:</strong> +1.</li><li><strong>Combat knives:</strong> +2.</li><li><strong>' +
                  'Merchandise:</strong> +15.</li>',
              );
            } else if (s.raiderstr <= 20) {
              html(
                '<li><strong>Pistols:</strong> +2.</li><li><strong>Combat knives:</strong> +2.</li><li><strong>' +
                  'Staffs:</strong> +1.</li><li><strong>Spears:</strong> +1.</li><li><strong>Merchandise:</strong>' +
                  ' +25.</li>',
              );
            } else if (s.raiderstr <= 35) {
              html(
                '<li><strong>Rifles:</strong> +2.</li><li><strong>Swords:</strong> +1.</li><li><strong>' +
                  'Wakizashis:</strong> +1.</li><li><strong>Merchandise:</strong> +45.</li>',
              );
            } else if (s.raiderstr <= 45) {
              html(
                '<li><strong>Rifles:</strong> +3.</li><li><strong>Swords:</strong> +1.</li><li><strong>' +
                  'Merchandise:</strong> +75.</li>',
              );
            } else if (s.raiderstr <= 55) {
              html(
                '<li><strong>Rifles:</strong> +3.</li><li><strong>Swords:</strong> +2.</li><li><strong>' +
                  'Merchandise:</strong> +85.</li>',
              );
            } else if (s.raiderstr <= 65) {
              html(
                '<li><strong>Rifles:</strong> +3.</li><li><strong>Pistols:</strong> +2.</li><li><strong>' +
                  'Swords:</strong> +3.</li><li><strong>Merchandise:</strong> +105.</li>',
              );
            } else if (s.raiderstr <= 95) {
              html(
                '<li><strong>Rifles:</strong> +3.</li><li><strong>Coilguns:</strong> +1.</li><li><strong>' +
                  'Swords:</strong> +1.</li><li><strong>Merchandise:</strong> +150.</li>',
              );
            } else if (s.raiderstr <= 145) {
              html(
                '<li><strong>Rifles:</strong> +1.</li><li><strong>Coilguns:</strong> +1.</li><li><strong>' +
                  'Swords:</strong> +1.</li><li><strong>Merchandise:</strong> +200.</li>',
              );
            } else {
              html(
                '<li><strong>Rifles:</strong> +3.</li><li><strong>Coilguns:</strong> +2.</li><li><strong>' +
                  'Swords:</strong> +2.</li><li><strong>Power Katanas:</strong> +1.</li><li><strong>' +
                  'Merchandise:</strong> +250.</li>',
              );
            }
            text(' ');
          } else {
            text(" Unfortunately, the raiders didn't leave much of value behind them.  ");
          }
          text(' ');
        } else {
          el('li', {}, () => {
            html('<strong>Cash:</strong> -$');
            print(setup.formatNumber(t.cashdec));
            text('.');
          });
          if (s.raidedgold >= 1) {
            el('li', {}, () => {
              html('<strong>Gold:</strong> -');
              print(setup.formatNumber(s.raidedgold));
              text('.');
            });
          }
          text(' ');
          if (s.raidedsilver >= 1) {
            el('li', {}, () => {
              html('<strong>Silver:</strong> -');
              print(setup.formatNumber(s.raidedsilver));
              text('.');
            });
          }
          text(' ');
          if (s.raidedfood >= 1) {
            el('li', {}, () => {
              html('<strong>Food:</strong> -');
              print(setup.formatNumber(s.raidedfood));
              text('.');
            });
          }
          text(' ');
          if (s.raidedswag >= 1) {
            el('li', {}, () => {
              html('<strong>Merchandise:</strong> -');
              print(setup.formatNumber(s.raidedswag));
              text('.');
            });
          }
          text(' ');
          if (s.raidrepair >= 1) {
            el('li', {}, () => {
              html('<strong>Disrepair:</strong> +');
              show(s.raidrepair, '$raidrepair');
              text('.');
            });
          }
          text(' ');
          if (s.mch.yardslot1.type === 9 && s.mch.yardslot1.level >= 0 && s.weatherroll <= 4 && s.diff >= 3) {
            html('<li><strong>Garden (I):</strong> -1.</li>');
          }
          text(' ');
          if (s.mch.yardslot2.type === 9 && s.mch.yardslot2.level >= 1 && s.weatherroll >= 5 && s.diff >= 3) {
            html('<li><strong>Garden (II):</strong> -1.</li>');
          }
          text(' ');
          if (s.mch.yardslot3.type === 9 && s.mch.yardslot3.level >= 1 && s.weatherroll <= 4 && s.diff >= 3) {
            html('<li><strong>Garden (III):</strong> -1.</li>');
          }
          text(' ');
          if (s.mch.yardslot4.type === 9 && s.mch.yardslot4.level >= 1 && s.weatherroll >= 5 && s.diff >= 3) {
            html('<li><strong>Garden (IV):</strong> -1.</li>');
          }
          text(' ');
        }
      });
      for (t.cpt of values(s.npc)) {
        text(' ');
        if (t.cpt.dayblock === 17) {
          text(' ');
          el('strong', {}, () => {
            show(t.cpt.girlname, '_cpt.girlname');
            text(' (Captain):');
          });
          text(' ');
          el('em', {}, () => {
            text('  ');
            if (s.raidchance <= 0) {
              text(' ');
              if (s.weatherroll <= 1) {
                text("I'm sorry, Sir, we were outnumbered. I saw at least two dozen raiders. If not more. ");
              }
              text(' ');
              if (s.weatherroll === 2) {
                text(
                  'Damn… They had a sniper over at that abandoned tower. Did you see him? Made it impossible to fortify the walls.',
                );
              }
              text(' ');
              if (s.weatherroll === 3) {
                text("We didn't see them coming, Sir. I'm sorry to have failed you.");
              }
              text(' ');
              if (s.weatherroll === 4) {
                text('Commander. We have to strengthen our guards. I need at least three more able-bodied soldiers.');
              }
              text(' ');
              if (s.weatherroll === 5) {
                text("We almost had them. I'm sorry if I've let you down, Commander.");
              }
              text(' ');
              if (s.weatherroll === 6) {
                text(
                  'They attacked in two groups. Made it impossible to defend both the walls and the gates. I need more men, Commander.',
                );
              }
              text(' ');
              if (s.weatherroll >= 7) {
                text("(Panting) I'm really sorry, Commander. If I've only had more men.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.weatherroll <= 1) {
                text('We took some hits but managed to drive them away. Victory!');
              }
              text(' ');
              if (s.weatherroll === 2) {
                text("We're a beacon of law and order! Victory!");
              }
              text(' ');
              if (s.weatherroll === 3) {
                text("That's how you do it!");
              }
              text(' ');
              if (s.weatherroll === 4) {
                text('(Panting) They didn’t stand a chance!');
              }
              text(' ');
              if (s.weatherroll === 5) {
                text('(Laughter) Did you see them running? Cowards!');
              }
              text(' ');
              if (s.weatherroll === 6) {
                text(
                  "Thank you for your help Commander! I'll make sure to strengthen the walls – they'll be too scared to attack us again.",
                );
              }
              text(' ');
              if (s.weatherroll >= 7) {
                text('Fuck, yeah! We did it. We drove them off. This calls for a celebration, Commander. ');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 313) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- RELIC HUNTER -</h3></center><hr>' +
          " Assigning Stacey as a relic hunter means she'll spend her days investigating clues and other leads related to one the many unique and fabled artifacts scattered across Ikaanos.  <br>" +
          '<br>' +
          ' Once the Investigation bar is filled, your journal will be updated with instructions on how to track that artifact down. You <strong>' +
          'must</strong> have Stacey assigned as a Follower throughout the entire quest.  <br><br>' +
          " The progress speed is decided by Stacey's (INTELLIGENCE + Discipline + Academics)/3. It's further modified by: <br>" +
          '<div class="tex8px"><br></div><li><strong>Corruption 70+:</strong> -15.</li><li><strong>' +
          'Corruption 90+:</strong> -15.</li><li><strong>Happiness below 20:</strong> -25.</li><li><strong>' +
          'Happiness below 10:</strong> -100.</li><li><strong>WILLPOWER below 10:</strong> -20.</li><li>' +
          '<strong>No Salary:</strong> -75.</li><li><strong>Salary:</strong> +5 (per $100, cap: +30).</li><li>' +
          '<strong>Fame 500+:</strong> +10.</li>',
      );
      el('li', {}, () => {
        html('<strong>Current Status:</strong> ');
        if (t.npc.status <= 2) {
          text('-10');
        } else {
          text('+10');
        }
      });
      html(
        '<li><strong>Historical Society standing (10+):</strong> +15.</li><li><strong>' +
          'Library (household):</strong> +5 (per level).</li><li><strong>No Library in household:</strong>' +
          ' -50.</li><br>',
      );
      el('center', {}, () => {
        html('<strong>CURRENT INVESTIGATION</strong><br>');
        if (s.quest_stacey >= 1 && t.npc.dayblock === 32) {
          text(' The quest for "');
          show(s.quest_staceyname, '$quest_staceyname');
          html('". <br><br><strong>PROGRESS</strong><br>');
          if (s.quest_stacey === 199) {
            html('<strong>COMPLETED!</strong><br><em>(See Journal)</em>');
          } else {
            el('progress', { value: String(s.quest_stacey), max: '100' });
          }
          text(' ');
        } else {
          html(' <em><strong>No investigations are currently active!</strong></em> ');
        }
      });
      html('<br>');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 314) {
    text(' ');
    if (s.quest_stacey >= 1 && s.quest_stacey <= 160) {
      text(' Stacey is currently investigating clues about the whereabouts of ');
      show(s.quest_staceyname, '$quest_staceyname');
      html(
        '. <br><br>' +
          ' You\'re also able to assist her research though "Manage House &gt; Office &gt; Help Stacey". <br>' +
          '<br><br><br><br>',
      );
      el('center', {}, () => {
        el('div', { class: 'padd20right' }, () => {
          html('<strong>PROGRESS</strong><br>');
          el('progress', { value: String(s.quest_stacey), max: '100' });
        });
      });
    }
    text(' ');
    if (s.quest_stacey === 199) {
      text(' Stacey has completed her investigations regarding ');
      show(s.quest_staceyname, '$quest_staceyname');
      text('. I should talk to her as soon as possible (Interact > Talk > Ask > About Relic). ');
    }
    text(' ');
    if (s.quest_stacey === 200) {
      text(' Stacey has gathered enough information for us to track down ');
      show(s.quest_staceyname, '$quest_staceyname');
      html('. <br><br><strong>Last known location:</strong>  ');
      if (s.quest_staceyloc === 20) {
        text('Hamilton Square.');
      }
      text(' ');
      if (s.quest_staceyloc === 25) {
        text('South Redhaven.');
      }
      text(' ');
      if (s.quest_staceyloc === 29) {
        text('Ishir Valley.');
      }
      text(' ');
      if (s.quest_staceyloc === 30) {
        text('Whitehaven.');
      }
      text(' ');
      if (s.quest_staceyloc === 40) {
        text("Crow's End.");
      }
      text(' ');
      if (s.quest_staceyloc === 45) {
        text('Procoms.');
      }
      text(' ');
      if (s.quest_staceyloc === 58) {
        text('The Wetlands.');
      }
      text(' ');
      if (s.quest_staceyloc === 65) {
        text('Marson Avenue.');
      }
      text(' ');
      if (s.quest_staceyloc === 80) {
        text('Streets of Raikan.');
      }
      text(' ');
      if (s.quest_staceyloc === 100) {
        text("Imogen's Barrow.");
      }
      text(' ');
      if (s.quest_staceyloc === 105) {
        text("Preacher's Pond.");
      }
      text(' ');
      if (s.quest_staceyloc === 110) {
        text('Darkmere.');
      }
      text(' ');
      if (s.quest_staceyloc === 111) {
        text('Corazon Jungles.');
      }
      text(' ');
      if (s.quest_staceyloc === 120) {
        text("Bela's Marsh.");
      }
      text(' ');
      if (s.quest_staceyloc === 135) {
        text('Silfren Woods.');
      }
      html(
        '<br><br><strong>Note!</strong> You need Stacey as an active Follower to progress this quest! <br>' +
          '<br> Search after the relic by clicking "Investigate Area &gt; Search for Relic." ',
      );
    }
    text(' ');
    if (s.quest_stacey === 201) {
      text(' We have recovered ');
      show(s.quest_staceyname, '$quest_staceyname');
      text("! It's up to me what to do with it (Stacey McClung > Process relic).   ");
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 315) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- RELIC COLLECTION -</h3></center><hr>');
      print(s.articol.join('<br>'));
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 316) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- TRADITIONALIST -</h3></center><hr> Traditionalists prefer <em>the old ways</em>' +
          " and anything even remotely tech-related is frowned upon. They are also friends of civic and domestic order; considered to be the ultimate structures for maintaining the traditions founded by mankind's enlightened ancestors. <br>" +
          '<br><strong>EFFECTS</strong>',
      );
      el('ul', {}, () => {
        html(
          '<li>Can never gain the Techie Trait.</li><li>Science skill is capped at 50.</li><li>' +
            'Loses Happiness (-2/day, minimum 30) if City Control or City Prosperity drops below 15.</li><li>' +
            'Prefers old-fashioned weapons in combat. A Traditionalist always receives a -20 chance penalty when using plasma guns or cyber cannons.</li>' +
            '<li>Gains Happiness (+2/day, cap: 100) if City Control <em>and</em>' +
            ' City Prosperity are both 75+.</li><li>' +
            'Has a x5 higher chance of utilizing bookshelves placed in a designated private room.</li>',
        );
        el('li', {}, () => {
          text("Tradition-bound professors are highly sought-after at Whitehaven Academy's Historical faculty. ");
          show(t.girlname, '_girlname');
          text(' would earn an extra $30/day if assigned as an Academics professor. ');
          if (t.npc.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' also accumulates Prestige twice as fast.');
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 317) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- USING FLOOR CRAWLERS -</h3></center><hr> Allowing ');
      show(t.girlname, '_girlname');
      text(" to use your household's pleasure slaves will boost ");
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' Happiness and Affection toward you, but also increase the wear and Stamina drain of your assigned Floor Crawlers. <br>' +
          '<br> Note that ',
      );
      show(t.girlname, '_girlname');
      text(' needs ');
      if (t.sex === 0) {
        text('either Corruption 50+, the Perverted or the Nymphomaniac trait');
      } else {
        text('Corruption 25+');
      }
      html(
        ' to actively use Floor Crawlers.  <br><br><strong>EFFECTS (if "<div class="green">WILL USE</div>' +
          '" is true):</strong>',
      );
      el('ul', {}, () => {
        html('<li>+2 Affection/day (up to Uninterested).</li><li>+1 Affection/day (up to Amiable).</li>');
        el('li', {}, () => {
          text('+1 Affection/day (up to Amiable) if ');
          show(t.girlnames, '_girlnames');
          text(' Corruption is 60+.');
        });
        html(
          '<li>+1 Happiness/day.</li><li>' +
            '+1 Affection/day (up to Amiable) and +1 Happiness/day if a Floor Crawler has <em>either</em>' +
            ' Fame 300+, Notoriety 100+ or Prestige 50+.</li>',
        );
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 318) {
    el('div', { id: 'wrapper2' }, () => {
      el('center', {}, () => {
        el('h3', {}, () => {
          text('- WEAPON SPECIALITY (');
          if (t.npc.traitweapon === 1) {
            text('PISTOLS & REVOLVERS');
          } else if (t.npc.traitweapon === 2) {
            text('RIFLES & SHOTGUNS');
          } else if (t.npc.traitweapon === 3) {
            text('HIGH-TECH');
          } else if (t.npc.traitweapon === 4) {
            text('AUTOMATIC RIFLES');
          } else if (t.npc.traitweapon === 6) {
            text('LIGHT SWORDS');
          } else if (t.npc.traitweapon === 7) {
            text('SPEARS');
          } else if (t.npc.traitweapon === 8) {
            text('HEAVY MELEE WEAPONS');
          }
          text(') -');
        });
      });
      html('<hr> Due to personal preference or a history of limited training experience, ');
      show(t.girlname, '_girlname');
      html(' excels when using a specific type of weapon. <br><br><strong>AFFECTED WEAPONS:</strong><br>');
      if (t.npc.traitweapon === 1) {
        html('<li>Pistol.</li><li>Revolver.</li><li>R55 Revolver.</li>');
      } else if (t.npc.traitweapon === 2) {
        html('<li>Rifle.</li><li>Pipe Gun.</li><li>Shotgun.</li><li>.50 cal Rifle.</li>');
      } else if (t.npc.traitweapon === 3) {
        html('<li>Coilgun.</li><li>Plasma Rifle.</li><li>Cyber Cannon.</li>');
      } else if (t.npc.traitweapon === 4) {
        html('<li>Automatic Rifle.</li><li>Minigun.</li>');
      } else if (t.npc.traitweapon === 6) {
        html('<li>Knife.</li><li>Sword.</li><li>Wakizaki.</li><li>Power Katana.</li><li>Dual Power Katana.</li>');
      } else if (t.npc.traitweapon === 7) {
        html('<li>Spear.</li><li>Polearm.</li>');
      } else if (t.npc.traitweapon === 8) {
        html('<li>Great Sword.</li><li>Great Axe.</li><li>Sacred Mallet.</li>');
        if (s.ownazuk >= 0) {
          html('<li>Sword of Azuk.</li>');
        }
        text(' ');
      }
      html('<br><strong>EFFECTS</strong><br> • ');
      show(t.girlname, '_girlname');
      text(' rolls an extra damage dice (+1D20) when equipped with ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' weapon specialty type.<br> • -25 chance penalty when <em>not</em> equipped with ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' weapon specialty type.<br>');
      if (t.npc.traitweapon === 2) {
        text(
          "• Doesn't suffer a chance penalty when attacking non-fortification enemies that are entrenched behind a wall.",
        );
      }
    });
    s.tutorial = 0;
  }
  text('  ');
  if (s.tutorial === 990) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- CHILDHOOD WEAPON SPECIALITY (MELEE) -</h3></center><hr>');
      show(t.girlname, '_girlname');
      html(
        ' developed this melee speciality while growing up. A childhood melee speciality can coexist with a separate ranged speciality. <br>' +
          '<br><strong>GROWTH ROLL</strong><br> • Tracked from age 10 until the natural 15th birthday.<br>' +
          ' • Base chance: 5% if the same eligible melee weapon remained equipped throughout the tracking period.<br>' +
          ' • +1 percentage point for each matching melee training session.<br>' +
          ' • +1 percentage point for each matching combat.<br><br><strong>AFFECTED WEAPONS:</strong><br>',
      );
      if (t.npc.raanaChildMeleeSpec === 6) {
        html('<li>Knife.</li><li>Sword.</li><li>Wakizaki.</li><li>Power Katana.</li><li>Dual Power Katana.</li>');
      } else if (t.npc.raanaChildMeleeSpec === 8) {
        html('<li>Great Sword.</li><li>Great Axe.</li><li>Sacred Mallet.</li><li>Sword of Azuk.</li>');
      }
      html(
        '<br><strong>EFFECTS</strong><br>' +
          ' • Uses the vanilla Weapon Speciality combat effects for this melee category.<br>' +
          ' • The separate childhood ranged speciality, if present, is used instead when fighting with ranged weapons.<br>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 991) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- CHILDHOOD WEAPON SPECIALITY (RANGED) -</h3></center><hr>');
      show(t.girlname, '_girlname');
      html(
        ' developed this ranged speciality while growing up. A childhood ranged speciality can coexist with a separate melee speciality. <br>' +
          '<br><strong>GROWTH ROLL</strong><br> • Tracked from age 10 until the natural 18th birthday.<br>' +
          ' • Base chance: 5% if the same eligible ranged weapon remained equipped throughout the tracking period.<br>' +
          ' • +1 percentage point for each matching ranged training session.<br>' +
          ' • +1 percentage point for each matching combat.<br><br><strong>AFFECTED WEAPONS:</strong><br>',
      );
      if (t.npc.raanaChildRangedSpec === 1) {
        html('<li>Pistol.</li><li>Revolver.</li><li>R55 Revolver.</li>');
      } else if (t.npc.raanaChildRangedSpec === 2) {
        html('<li>Rifle.</li><li>Pipe Gun.</li><li>Shotgun.</li><li>.50 cal Rifle.</li>');
      } else if (t.npc.raanaChildRangedSpec === 3) {
        html('<li>Coilgun.</li><li>Plasma Rifle.</li><li>Cyber Cannon.</li><li>Nemesis SR-C.</li>');
      } else if (t.npc.raanaChildRangedSpec === 4) {
        html('<li>Automatic Rifle.</li><li>Minigun.</li>');
      }
      html(
        '<br><strong>EFFECTS</strong><br>' +
          ' • Uses the vanilla Weapon Speciality combat effects for this ranged category.<br>' +
          ' • The separate childhood melee speciality, if present, is used instead when fighting with melee weapons.<br>',
      );
    });
    s.tutorial = 0;
  }
  text('  ');
  if (s.tutorial === 992) {
    html(
      '<div id="wrapper2"> <center><h3>- NITŌJUTSU -</h3></center> <hr>' +
        ' A separate childhood combat trait representing mastery of dual-blade technique. It is not a Weapon Speciality and does not replace Light Swords. <br>' +
        '<br> <strong>EFFECT</strong><br>' +
        ' • Unlocks the use of dedicated dual-katana / dual-wakizashi weapons once available.<br> </div>',
    );
    s.tutorial = 0;
  }
  text('  ');
  if (s.tutorial === 993) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- TEENAGER SURVIVOR -</h3></center><hr>' +
          ' She survived, but whether she truly escapes what happened to her remains uncertain. <br><br>' +
          ' The years before adulthood will determine how deeply those experiences shape her. She may find the strength to rise above them, turn them into ambition or purpose, seek safety in submission, build an entirely new life, or fail to recover from them at all. <br>' +
          '<br>',
      );
      if (t.npc.raanaTeenResolved === true) {
        text(' ');
        if (t.npc.raanaTeenPath) {
          text(' ');
          el('strong', {}, () => {
            text('The path she has taken is: ');
            print(setup.raanaTeenPathNameV1608(t.npc.raanaTeenPath));
            text('.');
          });
          text(' ');
        } else {
          html(' <strong>She has reached adulthood without following a defining path.</strong> ');
        }
        text(' ');
      } else {
        html(
          ' <strong>' +
            'The years ahead, and how she is treated during them, may shape the adult she becomes.</strong> ',
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 319) {
    text(' ');
    if (s.quest_space >= 1 && s.quest_space <= 2) {
      html(' Samuel asked me to help him search for his lost brothers-in-arms. <br><br>');
      if (s.quest_space === 1) {
        text(
          'Next time I visit Hamah Bay, I could start by asking around among the locals or see if I find any interesting information at Hamah Market.',
        );
      }
      text('  ');
    }
    text(' ');
    if (s.quest_space === 2) {
      html(
        ' <strong>Clue collected:</strong> A Spartan Company helmet at Hamah Market.  <br><br>' +
          ' I was told by the merchant that he acquired the helmet from a slaver known as "Decker". I could look for him at Hunter\'s Oasis. ',
      );
    }
    text(' ');
    if (s.quest_space === 3) {
      html(
        " A slaver known as Decker said he got the helmet from a camp about a day's trek to the northwest. I think we could find the place with the help of my map. <br>" +
          "<br> Heading north, towards Bela's Marsh, should hopefully lead us to this camp.   ",
      );
    }
    text(' ');
    if (s.quest_space === 5) {
      html(
        " I've freed Captain Sharpe from his prison in Kanji Gardens. <br><br>" +
          'I should befriend him further and ask what his hopes and dreams are. ',
      );
    }
    text(' ');
    if (s.quest_space <= 4) {
      html('<br><br><strong>Note!</strong> Samuel needs to be an assigned Follower throughout this quest! ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 320) {
    html(
      '<div id="wrapper2"> <center><h3>- HEALTH -</h3></center> <hr> <center>' +
        'HEALTH is a compound Attribute (STRENGTH+STAMINA+100)/2.</center> <br>' +
        " Apart from increasing STRENGTH and STAMINA through training, you're able to further enhance your maximum HEALTH with the help of implants that can be acquired from high-tech medical facilities.  </div>",
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 321) {
    html(
      '<div id="wrapper2"> <center><h3>- SUPERFICIAL -</h3></center> <hr>' +
        ' This NPC primarily judges another person based on his or her attractiveness, often disregarding other personality traits such as kindness, intelligence and charisma.   <br>' +
        '<br> <strong>EFFECTS:</strong><br>' +
        ' • +20 chance bonus to Seduction/Persuasion rolls if your BEAUTY is 80+.<br>' +
        ' • +40 chance bonus to Seduction/Persuasion rolls if your BEAUTY is 100+.<br>' +
        ' • -10 penalty to Seduction/Persuasion rolls if your BEAUTY is below 50. <br>' +
        ' • -40 penalty to Seduction/Persuasion rolls if your BEAUTY is below 30. <br>' +
        ' • -1 Affection per day (down to Amiable) if your BEAUTY is below 50. <br>' +
        ' • -2 Affection per day (down to Friendly) if your BEAUTY is below 30. <br>' +
        ' • -1 Happiness per day (down to 60) if married to you and if your BEAUTY is below 30. <br>' +
        " • Won't take CHARISMA bonuses into account for Seduction and Persuasion rolls. <br> <br>" +
        " Note that Superficial NPCs judge their affection based on the MC's Base BEAUTY stat.  </div>",
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 322) {
    html(
      '<div id="wrapper2"> <center><h3>- SPARTAN -</h3></center> <hr>' +
        " This NPC belongs to the Spartan Company who've suffered through the horrors of The Haalu Plateau together. He has the following effects <em>" +
        'if</em> fighting alongside another member of The Spartan Company: <br><br> <strong>EFFECTS:</strong>' +
        ' <ul> <li>+10 damage to all Ranged combat attacks.</li> <li>' +
        '+5 additional damage to all Ranged combat attacks if <em>another</em>' +
        ' Spartan has fallen (incapacitated or dead) in combat.</li> </ul> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 323) {
    text(' ');
    if (s.quest_head === 1) {
      text("I could confront Abbot Roo regarding one of the Headkillers' missing sister.");
    }
    text(' ');
    if (s.quest_head === 2) {
      text(
        'The "sister" is currently hiding on the second floor of Abbot Roo\'s store. The merchant gave me permission to speak with her.',
      );
    }
    text(' ');
    if (s.quest_head === 3) {
      text(
        "If I want to save Evelyn from her misery, I could go talk to Abbot Roo and see if he's willing to sign her slave document over to me.",
      );
    }
    text(' ');
    if (s.quest_head === 4 || s.quest_head === 5) {
      text("I can find Evelyn's roaming location in Redhaven.");
    }
    text(' ');
    if (s.quest_head === 6) {
      html(
        "I'm now in possession of Evelyn Whitlock. <br><br>" +
          " I'll have to confront the Headkiller's Crew about this, or they might start causing trouble. I should bring Evelyn as a Follower and see what they have to say.",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 324) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- SCIENCE STUDENT -</h3></center><hr><div class="row">' +
          ' <div class="questright padd70left future tex18px"> <strong>Daily cost:</strong> $60<br> <strong>' +
          'Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
          'Age:</strong> 13+<br> <strong>Risks:</strong> <div class="green">None</div> </div> </div><br>' +
          ' Assigning ',
      );
      show(t.girlname, '_girlname');
      text(
        ' to the prestigious Whitehaven Academy (Science and Hardware program, commonly known as The SaH) will improve ',
      );
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' knowledge in everything from natural history to advanced computers and Grid navigation. <br><br>' +
          '<strong>BASE INCREASE CHANCES</strong><br><li><strong>Science:</strong>' +
          ' 20% chance/day (cap: 120).  </li><li><strong>Academics:</strong> 12% chance/day (cap: 120).  </li>' +
          '<li><strong>Discipline:</strong> 8% chance/day (cap: 90).  </li><li><strong>' +
          'Techie Trait Value:</strong> 5% chance/day (if INTELLIGENCE is 60+).</li><li><strong>' +
          'INTELLIGENCE:</strong> 8% chance/day (cap: 120).  </li><li><strong>WILLPOWER:</strong>' +
          ' 3% chance/day (cap: 80).  </li><br>' +
          " Bases chances for skills and ATTRIBUTES start to decrease after they've reached 80+. Most Bases chances are however higher if a skill or ATTRIBUTE is below 40.   <br>" +
          '<br><strong>OTHER NOTES</strong>',
      );
      el('li', {}, () => {
        html('<strong>Head Professor:</strong> ');
        if (s.days <= 5301) {
          text('Obaar Walker');
        } else {
          text('Desmond Child');
        }
        text('.');
      });
      html('<li><strong>Stamina loss:</strong> -10.</li><li><strong>Influence (You):</strong> +2/day.</li>');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 325) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- HISTORY STUDENT -</h3></center><hr><div class="row">' +
          ' <div class="questright padd70left future tex18px"> <strong>Daily cost:</strong> $60<br> <strong>' +
          'Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
          'Age:</strong> 13+<br> <strong>Risks:</strong> <div class="green">None</div> </div> </div><br>' +
          ' Assigning ',
      );
      show(t.girlname, '_girlname');
      text(' to the prestigious Whitehaven Academy (History and Anthropology program) will improve ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        " knowledge of Earth's history, Raanic history and a thorough overview of life and events on other planets before The Severance. <br>" +
          '<br><strong>BASE INCREASE CHANCES</strong><br><li><strong>Academics:</strong>' +
          ' 25% chance/day (cap: 120).  </li><li><strong>Science:</strong> 12% chance/day (cap: 120).  </li>' +
          '<li><strong>Discipline:</strong> 9% chance/day (cap: 90).  </li><li><strong>INTELLIGENCE:</strong>' +
          ' 9% chance/day (cap: 120).  </li><li><strong>WILLPOWER:</strong> 3% chance/day (cap: 80).  </li><br>' +
          " Bases chances for skills and ATTRIBUTES start to decrease after they've reached 80+. Most Bases chances are however higher if a skill or ATTRIBUTE is below 40.   <br>" +
          '<br><strong>OTHER NOTES</strong><li><strong>Head Professor:</strong> Nadarian Wolf.</li><li><strong>' +
          'Stamina loss:</strong> -10.</li><li><strong>Influence (You):</strong> +2/day.</li>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 326) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- ADMINISTRATION AND DOMESTIC ARTS -</h3></center><hr><div class="row">' +
          ' <div class="questright padd70left future tex18px"> <strong>Daily cost:</strong> $60<br> <strong>' +
          'Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
          'Age:</strong> 13+<br> <strong>Risks:</strong> <div class="green">None</div> </div> </div><br>' +
          ' Assigning ',
      );
      show(t.girlname, '_girlname');
      text(' to the prestigious Whitehaven Academy (Domestic Arts Program) will give ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' a thorough understanding of household economy, gastronomy, medicine and ');
      if (t.sex === 0) {
        text('maid');
      } else {
        text('footman');
      }
      html(
        ' services. <br><br><strong>BASE INCREASE CHANCES</strong><br><li><strong>Domestic:</strong>' +
          ' 18% chance/day (cap: 120).  </li><li><strong>Administration:</strong>' +
          ' 18% chance/day (cap: 100).  </li><li><strong>Gardening:</strong> 16% chance/day (cap: 130).  </li>' +
          '<li><strong>Medicine:</strong> 10% chance/day (cap: 40).  </li><li><strong>Discipline:</strong>' +
          ' 12% chance/day (cap: 90).  </li><br>' +
          " Bases chances for skills and ATTRIBUTES start to decrease after they've reached 80+. Most Bases chances are however higher if a skill or ATTRIBUTE is below 40.   <br>" +
          '<br><strong>OTHER NOTES</strong>',
      );
      el('li', {}, () => {
        html('<strong>Head Professor:</strong> ');
        if (s.days <= 675) {
          text('Theresa Vimaar');
        } else {
          text('Shaddie Helmerson');
        }
        text('.');
      });
      html('<li><strong>Stamina loss:</strong> -10.</li><li><strong>Influence (You):</strong> +2/day.</li>');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 327) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- GYMNASTICS AND PERFORMANCE -</h3></center><hr><div class="row">' +
          ' <div class="questright padd70left future tex18px"> <strong>Daily cost:</strong> $80<br> <strong>' +
          'Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px"> <strong>' +
          'Age:</strong> 13+<br> <strong>Risks:</strong> <div class="red">Medium</div> </div> </div><br>' +
          ' Assigning ',
      );
      show(t.girlname, '_girlname');
      text(' to the prestigious Whitehaven Academy (Gymnastics and Performance Program) will mold ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' body into chiseled perfection using several established techniques known as "The Prancing Pony" and "The Dolme Dance". <br>' +
          '<br><strong>BASE INCREASE CHANCES</strong><br><li><strong>Acrobatics:</strong>' +
          ' 18% chance/day (cap: 120).  </li><li><strong>Dancing:</strong> 18% chance/day (cap: 120).  </li>' +
          '<li><strong>Discipline:</strong> 16% chance/day (cap: 90).  </li><li><strong>Performance:</strong>' +
          ' 10% chance/day (cap: 120).  </li><li><strong>STRENGTH:</strong> 12% chance/day (cap: 90).  </li>' +
          '<li><strong>STAMINA:</strong> 12% chance/day (cap: 120).  </li><li><strong>DEXTERITY:</strong>' +
          ' 12% chance/day (cap: 120).  </li><br>' +
          " Bases chances for skills and ATTRIBUTES start to decrease after they've reached 80+. Most Bases chances are however higher if a skill or ATTRIBUTE is below 40. Also note that small-bodied students have a harder time increasing STRENGTH, while big-bodied pupils receive noticeable penalties to their DEXTERITY increase roll. <br>" +
          '<br><strong>OTHER NOTES</strong>',
      );
      el('li', {}, () => {
        html('<strong>Head Professor:</strong> ');
        if (s.days <= 6752) {
          text('Geoffrey Dolme');
        } else {
          text('Kampher Dolme');
        }
        text('.');
      });
      html('<li><strong>Stamina loss:</strong> -25.</li><li><strong>Influence (You):</strong> +2/day.</li>');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial >= 328 && s.tutorial <= 331) {
    text(' ');
    t.acaskill = 0;
    text(' ');
    t.techskill = 0;
    text(' ');
    t.prestgain = 0;
    text(' ');
    t.disloss = 0;
    text(' ');
    t.acabase = 70;
    text(' ');
    t.techbase = 90;
    text(' ');
    t.lecaca = 35;
    text(' ');
    t.lectech = 35;
    text(' ');
    t.rank = 0;
    text(' ');
    if (t.npc.status <= 2 && s.diff >= 3) {
      t.rank = 15;
      t.acabase -= 15;
      t.techbase -= 15;
    }
    text('  ');
    if (t.npc.traittrad >= 75) {
      t.acabase += 30;
      t.acatrad = 30;
    }
    text('  ');
    if (t.npc.traitswg >= 1) {
      t.techbase += 40;
      t.swgb = 40;
    }
    text(' ');
    if (t.npc.aca >= 60) {
      t.lecaca += 10;
    }
    text(' ');
    if (t.npc.tech >= 60) {
      t.lectech += 10;
    }
    text(' ');
    if (t.npc.aca >= 80) {
      t.acabase += 5;
      t.acaskill += 5;
    }
    text(' ');
    if (t.npc.aca >= 90) {
      t.acabase += 15;
      t.acaskill += 15;
    }
    text(' ');
    if (t.npc.aca >= 100) {
      t.acabase += 15;
      t.acaskill += 15;
    }
    text(' ');
    if (t.npc.aca >= 120) {
      t.acabase += 25;
      t.acaskill += 25;
    }
    text(' ');
    if (t.npc.tech >= 80) {
      t.techbase += 5;
      t.techkill += 5;
    }
    text(' ');
    if (t.npc.tech >= 90) {
      t.techbase += 15;
      t.techskill += 15;
    }
    text(' ');
    if (t.npc.tech >= 100) {
      t.techbase += 15;
      t.techskill += 15;
    }
    text(' ');
    if (t.npc.tech >= 120) {
      t.techbase += 25;
      t.techskill += 25;
    }
    text(' ');
    if (t.npc.prest >= 50) {
      t.acabase += 5;
      t.techbase += 5;
      t.prestgain += 5;
    }
    text(' ');
    if (t.npc.prest >= 150) {
      t.acabase += 15;
      t.techbase += 15;
      t.prestgain += 15;
    }
    text(' ');
    if (t.npc.prest >= 250) {
      t.acabase += 5;
      t.techbase += 5;
      t.prestgain += 5;
    }
    text(' ');
    if (t.npc.prest >= 500) {
      t.acabase += 15;
      t.techbase += 15;
      t.prestgain += 15;
    }
    text(' ');
    if (t.npc.discipline <= 19) {
      t.acabase -= 15;
      t.techbase -= 15;
      t.disloss += 15;
    }
    text(' ');
    if (t.npc.discipline <= 39) {
      t.acabase -= 15;
      t.techbase -= 15;
      t.disloss += 15;
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 328) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- ACADEMICS LECTURER -</h3></center><hr>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'questright padd70left future tex18px' }, () => {
          html('<strong>Daily income:</strong>');
          el('div', { class: 'green' }, () => {
            text('+$');
            show(t.lecaca, '_lecaca');
          });
          html('<br><strong>Hours:</strong> 8 a.m. to 3 p.m.<br><strong>Required skill:</strong> Academics (40+) ');
        });
        html(
          '<div class="questleft future tex18px"> <strong>Age:</strong> 15+<br> <strong>Risks:</strong>' +
            ' <div class="green">None</div> </div>',
        );
      });
      html('<br>');
      show(t.girlname, '_girlname');
      text(' will work as a lecturer that holds daily classes and fills in for the professors. ');
      if (t.sex === 0) {
        text("She'll");
      } else {
        text("He'll");
      }
      html(
        ' also act as a classroom assistant. <br><br><strong>BASE INCREASE CHANCES</strong><br><li><strong>' +
          'Academics:</strong> 5% chance/day (cap: 90).  </li><li><strong>Discipline:</strong>' +
          ' 2% chance/day (cap: 90).  </li><li><strong>INTELLIGENCE:</strong> 8% chance/day (cap: 90).  </li>' +
          '<li><strong>WILLPOWER:</strong> 5% chance/day (cap: 80).  </li><br><strong>OTHER NOTES</strong><li>' +
          '<strong>Stamina loss:</strong> -12.</li>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 329) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- ACADEMICS PROFESSOR -</h3></center><hr>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'questright padd70left future tex18px' }, () => {
          html('<strong>Daily income:</strong>');
          el('div', { class: 'green' }, () => {
            text('+$');
            show(t.acabase, '_acabase');
          });
          html('<br><strong>Hours:</strong> 8 a.m. to 3 p.m.<br><strong>Required skill:</strong> Academics (70+) ');
        });
        el('div', { class: 'questleft future tex18px' }, () => {
          html('<strong>Age:</strong> ');
          if (s.credit >= 6000) {
            text('15+');
          } else {
            text('21+');
          }
          html('<br><strong>Risks:</strong><div class="green">None</div>');
        });
      });
      html('<br>');
      show(t.girlname, '_girlname');
      html(
        " will earn a professor's assignment and teach classes as a master lecturer in history, geography and literature. <br>" +
          '<br><strong>BASE INCREASE CHANCES</strong><br><li><strong>Academics:</strong>' +
          ' 5% chance/day (cap: 100).  </li><li><strong>Discipline:</strong> 2% chance/day (cap: 90).  </li>' +
          '<li><strong>INTELLIGENCE:</strong> 6% chance/day (cap: 100).  </li><li><strong>WILLPOWER:</strong>' +
          ' 10% chance/day (cap: 80).  </li><li><strong>Prestige:</strong>' +
          ' 16% chance/day (if Academics is 90+).</li><br><strong>OTHER NOTES</strong><li><strong>' +
          'Stamina loss:</strong> -12.</li><li><strong>Influence (You):</strong> +4/day.</li><li><strong>' +
          'Base income:</strong> $70.</li>',
      );
      el('li', {}, () => {
        html('<strong>From skill:</strong> +$');
        show(t.acaskill, '_acaskill');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>From Prestige:</strong> +$');
        show(t.prestgain, '_prestgain');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>From Status:</strong> -$');
        show(t.rank, '_rank');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>From Discipline:</strong> -$');
        show(t.disloss, '_disloss');
        text('.');
      });
      if (t.npc.traittrad >= 75) {
        el('li', {}, () => {
          html('<strong>Traditionalist trait:</strong> +$');
          show(t.acatrad, '_acatrad');
          text('.');
        });
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 330) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- SCIENCE LECTURER -</h3></center><hr>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'questright padd70left future tex18px' }, () => {
          html('<strong>Daily income:</strong>');
          el('div', { class: 'green' }, () => {
            text('+$');
            show(t.lectech, '_lectech');
          });
          html('<br><strong>Hours:</strong> 8 a.m. to 3 p.m.<br><strong>Required skill:</strong> Science (40+) ');
        });
        html(
          '<div class="questleft future tex18px"> <strong>Age:</strong> 15+<br> <strong>Risks:</strong>' +
            ' <div class="green">None</div> </div>',
        );
      });
      html('<br>');
      show(t.girlname, '_girlname');
      text(' will work as a lecturer that holds daily classes and fills in for the professors. ');
      if (t.sex === 0) {
        text("She'll");
      } else {
        text("He'll");
      }
      html(
        ' also act as a classroom assistant. <br><br><strong>BASE INCREASE CHANCES</strong><br><li><strong>' +
          'Science:</strong> 5% chance/day (cap: 100).  </li><li><strong>Discipline:</strong>' +
          ' 2% chance/day (cap: 90).  </li><li><strong>Techie Trait Value:</strong>' +
          ' 5% chance/day (if INTELLIGENCE is 60+).</li><li><strong>INTELLIGENCE:</strong>' +
          ' 8% chance/day (cap: 100).  </li><li><strong>WILLPOWER:</strong> 5% chance/day (cap: 80).  </li><br>' +
          '<br><strong>OTHER NOTES</strong><li><strong>Stamina loss:</strong> -12.</li>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 331) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- SCIENCE PROFESSOR -</h3></center><hr>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'questright padd70left future tex18px' }, () => {
          html('<strong>Daily income:</strong>');
          el('div', { class: 'green' }, () => {
            text('+$');
            show(t.techbase, '_techbase');
          });
          html('<br><strong>Hours:</strong> 8 a.m. to 3 p.m.<br><strong>Required skill:</strong> Science (70+) ');
        });
        el('div', { class: 'questleft future tex18px' }, () => {
          html('<strong>Age:</strong> ');
          if (s.credit >= 6000) {
            text('15+');
          } else {
            text('21+');
          }
          html('<br><strong>Risks:</strong><div class="green">None</div>');
        });
      });
      html('<br>');
      show(t.girlname, '_girlname');
      html(
        " will earn a professor's assignment and teach classes as a master lecturer in science, technology and computer hardware. <br>" +
          '<br><strong>BASE INCREASE CHANCES</strong><br><li><strong>Science:</strong>' +
          ' 5% chance/day (cap: 100).  </li><li><strong>Discipline:</strong> 3% chance/day (cap: 100).  </li>' +
          '<li><strong>Techie Trait Value:</strong> 5% chance/day (if INTELLIGENCE is 60+).</li><li><strong>' +
          'INTELLIGENCE:</strong> 6% chance/day (cap: 110).  </li><li><strong>WILLPOWER:</strong>' +
          ' 12% chance/day (cap: 80).  </li><li><strong>Prestige:</strong>' +
          ' 16% chance/day (if Science is 90+).</li><br><strong>OTHER NOTES</strong><li><strong>' +
          'Stamina loss:</strong> -12.</li><li><strong>Influence (You):</strong> +4/day.</li><li><strong>' +
          'Base income:</strong> $90.</li>',
      );
      el('li', {}, () => {
        html('<strong>From skill:</strong> +$');
        show(t.techskill, '_techskill');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>From Prestige:</strong> +$');
        show(t.prestgain, '_prestgain');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>From Status:</strong> -$');
        show(t.rank, '_rank');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>From Discipline:</strong> -$');
        show(t.disloss, '_disloss');
        text('.');
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 332) {
    html(
      '<div id="wrapper2"> <center><h3>- ACADEMY ASSIGNMENTS -</h3></center> <hr> <em><strong>' +
        'Academy Assignments have been moved to "Jobs &amp; Titles &gt; City Assignments"!</strong></em>' +
        ' </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 333) {
    text(' ');
    if (s.quest_armand >= 7 && s.quest_armand <= 9) {
      html(
        "Armand has informed his boss at The Bank of Ikaanos that I'm interested in helping out to track down a group of robbers.  <br>" +
          '<br> I should head to Crystal Heights and investigate the vault. <br><br> I <strong>cannot</strong>' +
          ' have Armand assigned as a Follower during this quest! ',
      );
    }
    text(' ');
    if (s.quest_armand === 10) {
      text(
        "I've found some interesting clues in the vault at The Bank of Ikaanos. I should check the records at Town Hall. I got a few loose ends I need to tie up.",
      );
    }
    text(' ');
    if (s.quest_armand === 11) {
      html(
        "Several clues point toward The Masters Gang – some of the targeted safe boxes were also containing valuables or other interesting items belonging to the Masters family's enemies. <br>" +
          '<br>' +
          ' I should ask around at the taverns of Ikaanos regarding the whereabouts of Mr. Masters and his crew. ',
      );
    }
    text(' ');
    if (s.quest_armand === 12) {
      html(
        " A tracker by the name of Sven Holgersson gave me the last known location of The Masters Crew. They're located about a mile south of Kahill Outpost. <br>" +
          '<br> I should bring a well-equipped crew and see if I can find them. ',
      );
    }
    text(' ');
    if (s.quest_armand === 13) {
      html(
        ' I have recovered the valuables Lt. Masters stole from The Bank of Ikaanos. <br><br>' +
          ' I should speak to Mr. Wilcox in Crystal Heights (Bank of Ikaanos) and tell him the good news. <br>' +
          '<br>' +
          " I could also investigate the strange stone in my office once I'm back home (Manage House &gt; Office &gt; The Raxior Stone). ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 334) {
    html(
      '<div id="wrapper2"> <center><h3>- THE MASTERS OF EMERALD CITY -</h3></center> <hr> <strong>' +
        '10-10-2485, THE WHITE HERALD</strong> <br><br>' +
        " In the wake of the great debacle regarding Wisconsin Adler's failed business venture in Lake City, which was extensively covered in an earlier article by our traveling reporter Miss Boulay, the republic high magistrate has sentenced several prominent businessmen to long sentences due to their overdue loans. Wanton Elmar, a tobacco tradesman, as well as Henry Oates, a renowned host at The Orient, were overlaid with asset violation accusations leading to their imprisonment. <br>" +
        '<br>' +
        " The Masters brothers, Tancred and Stephan, refused to take responsibility in the 'Wisconsin triad', resulting in a violent clash against Skyguard forces before one of them managed to flee the city. The Masters' shady family background as dark age warlords was obviously confirmed by their actions against the state and the remnants of this once great house is now rumored to consist of a roaming gang of raiders lead by their third younger brother, Bartholomew Masters, a dishonorably discharged marine soldier and space pilot formerly stationed at USS Seneca. Mr. B. Masters has also recently been charged with high treason after stealing valuable equipment and arms from a Skyguard facility in Upper Westside. <br>" +
        '<br>' +
        " Stephan Masters, who escaped justice, remains at large with unverified reports saying he's been spotted in New Eden. <br>" +
        '<br>' +
        " Most of the Masters holdings in Emerald City have been annexed or procured by the House's arch enemies, including a collection of highly valuable geological artifacts.  <br>" +
        '<br> <center><strong>JOURNAL UPDATED!</strong></center> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 335) {
    html(
      '<div id="wrapper2"> <center><h3>- LEONARD RAXIOR -</h3></center> <hr> <strong>' +
        '05-08-2469, THE WHITE HERALD</strong> <br><br>' +
        " One of Whitehaven's prominent Professors, Leonard Bale Raxior, was killed last night after making his way home from a candlelight supper at a nearby neighbor. According to SGPD, witnesses saw a shadowy figure following the aging professor, who was later found with multiple stab wounds to his chest and abdomen. <br>" +
        '<br>' +
        " Another report also confirmed an unsuccessful break-in attempt at his studio apartment on Falmer Street. Agent Lucas Thomson says that the break-in was most likely stopped by the Professor's rigid security systems. <br>" +
        '<br>' +
        ' Professor Raxior leaves no children to inherit his vast collection of geological artifacts, which consists of many interesting stones, objects and other items found across the Irendorian continent.  <br>' +
        '<br>' +
        ' The Professor was also in possession of several unique First Wave statues that were supposedly donated to the palace gardens just a couple of weeks before his death.    </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 336) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- SLOPPY -</h3></center><hr>');
      show(t.girlname, '_girlname');
      text(' has a very unorganized mindset and often fails to finish ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' tasks properly. ');
      if (t.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      html(
        ' also receive penalties to various jobs and suffers more Stress and Stamina loss when having an active assignment. <br>' +
          '<br><strong>EFFECTS:</strong>',
      );
      el('ul', {}, () => {
        html('<li>Has a small risk (15%) to decrease Discipline by one point per day (down to 30).</li>');
        el('li', {}, () => {
          text('No Influence gains from ');
          if (t.sex === 0) {
            text('maid');
          } else {
            text('footman');
          }
          text(' assignments.');
        });
        el('li', {}, () => {
          text('Cannot increase Discipline and Domestic from ');
          if (t.sex === 0) {
            text('maid');
          } else {
            text('footman');
          }
          text(' assignments. ');
        });
        html(
          '<li>-20 chance penalty for all Homeschooling sessions.</li><li>' +
            '-10 Guard training penalty if assigned as a Captain.</li><li>' +
            '+2 Stress/day and -2 additional Stamina Points/day if assigned to any job except Follower or Gardener.</li>' +
            '<li>-1 Guard Power when assigned as a Guard.</li><li>' +
            'An additional +3 Happiness and +2 Affection (up to Amiable) boost when taking a day off.</li>',
        );
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 337) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- BRATTY -</h3></center><hr>');
      show(t.girlname, '_girlname');
      text(' considers ');
      if (t.sex === 0) {
        text('herself');
      } else {
        text('himself');
      }
      text(' above everyone else, except ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' Houselord who <em>might</em> be seen as an equal. <br><br>');
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(' demeanor gives ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(
        ' a penalty on home-schooling sessions that does not use the strictest discipline. This trait also adds a penalty to all Manipulation checks made against ',
      );
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' as ');
      if (t.sex === 0) {
        text("she's");
      } else {
        text("he's");
      }
      html(
        ' much more resistant towards being exploited.  <br><br><strong>EFFECTS</strong><br>' +
          ' • A 15% chance to increase <strong>Defiance</strong>' +
          " by one point per day (cap: 10) if the Brat's WILLPOWER is 40+.<br>" +
          ' • A -15 penalty to all Manipulation/Threaten rolls. <br>' +
          ' • A -20 penalty to all homeschooling sessions that don’t use a Discipline focus.<br>' +
          " • A noticeable bonus to decreasing pupils' WILLPOWER when assigned as an Educator (Dominate setting: ON), <em>" +
          "if</em> the Brat's WILLPOWER is higher than the pupil's.<br>" +
          ' • Immune to Household Depravity (Happiness loss).<br>',
      );
      if (t.npc.age >= 18 && t.npc.sex === 0) {
        html(
          '• Bratty NPCs with the Submissive Trait receive a larger Affection bonus during rough/bondage sex orgasms.<br>',
        );
      }
      html(
        ' • 50% slower Anger recovery.<br>' +
          " • Placing two or more Bratty NPCs in the same room will reduce each Bratty NPC's Stamina points (up to -6/per day).<br>" +
          ' • Double WILLPOWER gains from most Encourage/Compliment actions.<br><br><strong>' +
          'HOW TO DECREASE</strong><br> • <strong>Spanking:</strong>' +
          ' 10% per slap if Dominant approach, Pain is 6+ <em>and</em> either Respect is 15+ <em>or</em>' +
          ' Fear is 5+. Chance is reduced to 5% of Discipline is below 60.<br>' +
          ' • This trait has a 10% chance of decreasing by one point per day if ',
      );
      show(t.girlname, '_girlname');
      html(' is assigned at either The Arena or The Abbey.<br>');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 338) {
    el('div', { id: 'wrapper2' }, () => {
      t.dmg = 5;
      if (s.faction.ikaanos.control <= 19) {
        t.dmg += 5;
      }
      if (s.faction.ikaanos.control <= 9) {
        t.dmg += 5;
      }
      if (s.faction.ikaanos.control <= 0) {
        t.dmg += 20;
      }
      if (t.npc.melee >= 50) {
        t.dmg -= 2;
      }
      if (t.npc.melee >= 40 && t.npc.meleepower >= 1) {
        text(' ');
        t.dmg -= t.npc.meleepower;
        text(' ');
      }
      if (t.npc.ranged >= 40 && t.npc.rangedpower >= 1) {
        text(' ');
        t.dmg -= t.npc.rangedpower;
        text(' ');
      }
      if (t.npc.survival <= 9) {
        t.dmg += 5;
      }
      if (t.npc.survival <= 29) {
        t.dmg += 3;
      }
      if (t.npc.survival <= 39) {
        t.dmg += 3;
      }
      if (t.npc.survival >= 60) {
        t.dmg -= 5;
      }
      if (t.npc.armorwear === 'leather' || t.npc.armorwear === 'hleather' || t.npc.armorwear === 'padded') {
        t.dmg -= 3;
      }
      if (t.npc.armorwear === 'combat' || t.npc.armorwear === 'duraplate' || t.npc.armorwear === 'weave') {
        t.dmg -= 5;
      }
      if (
        t.npc.armorwear === 'wega' ||
        t.npc.armorwear === 'hulc' ||
        t.npc.armorwear === 'stealth' ||
        t.npc.armorwear === 'aet'
      ) {
        t.dmg -= 15;
      }
      if (s.diff >= 3) {
        t.dmg += 8;
      }
      if (s.diff <= 2) {
        t.dmg = -15;
      }
      if (s.diff <= 1) {
        t.dmg = 0;
      }
      if (t.dmg <= 0) {
        t.dmg = 0;
      }
      t.yield = 0;
      t.rangede = 0;
      t.surv = 0;
      t.traits = 0;
      if (t.npc.survival <= 9) {
        t.yield -= 10;
        text(' ');
        t.surv -= 10;
        text(' ');
      }
      if (t.npc.survival <= 19) {
        t.yield -= 10;
        t.surv -= 10;
        text(' ');
      }
      if (t.npc.survival >= 40) {
        t.yield += 5;
        t.surv += 5;
        text(' ');
      }
      if (t.npc.survival >= 60) {
        t.yield += 15;
        t.surv += 15;
        text(' ');
      }
      if (t.npc.survival >= 80) {
        t.yield += 25;
        t.surv += 25;
        text(' ');
      }
      if (t.npc.survival >= 110) {
        t.yield += 15;
        t.surv += 15;
        text(' ');
      }
      if (t.npc.traitrel === 6 && t.npc.devotion >= 60) {
        t.yield += 10;
        t.traits += 10;
      }
      if (t.npc.traitwild >= 1) {
        t.yield += 15;
        t.traits += 15;
        text(' ');
      }
      if (t.npc.traitjag >= 1) {
        t.yield += 15;
        t.traits += 15;
        text(' ');
      }
      if (t.npc.masterlove <= 29) {
        t.yield -= 3;
      }
      if (t.npc.masterlove <= 49) {
        t.yield -= 3;
      }
      if (t.npc.meleeweapon === 'knife') {
        t.yield += 5;
      }
      if (t.npc.meleeweapon !== 'knife') {
        t.yield -= 10;
      }
      if (t.npc.weapon === 'none') {
        t.yield -= 65;
        t.rangede = -1;
      }
      if (
        t.npc.weapon === 'plasma' ||
        t.npc.weapon === 'pistol' ||
        t.npc.weapon === 'r55' ||
        t.npc.weapon === 'gl' ||
        t.npc.weapon === 'cybercannon' ||
        t.npc.weapon === 'revolver' ||
        t.npc.weapon === 'automaticrifle'
      ) {
        t.yield -= 40;
      }
      if (t.npc.weapon === 'crossbow') {
        t.yield += 5;
        t.rangede = 1;
        text(' ');
      }
      if (t.npc.weapon === 'rifle') {
        t.yield += 10;
        t.rangede = 2;
        text(' ');
      }
      if (t.npc.weapon === 'rifle50') {
        t.yield += 15;
        t.rangede = 3;
        text(' ');
      }
      if (t.npc.weapon === 'shotgun') {
        t.yield += 10;
        t.rangede = 2;
        text(' ');
      }
      html('<h3><center><strong>- HUNTER -</strong></center></h3><hr>');
      el('div', { class: 'row' }, () => {
        html(
          '<div class="questright padd70left future tex18px"> <strong>Daily income:</strong> Special<br>' +
            ' <strong>Hours:</strong> 8 a.m. to 4.30 p.m.<br> </div>',
        );
        el('div', { class: 'questleft future tex18px' }, () => {
          html('<strong>Age:</strong> Any<br><strong>Req. Affection:</strong> ');
          if (t.npc.masterlove >= 20) {
            text('Uninterested+');
          } else {
            html('<div class="red">Uninterested+</div>');
          }
          html('<br>');
        });
      });
      html(
        '<br>' +
          " Assigning an NPC as Hunter will accumulate a daily batch of Raw meat, Pelts and Skins – based on the Hunter's Survival and Wildborn Trait Value.  <br>" +
          '<br> The <strong>Wildborn</strong> and <strong>Jaeger</strong>' +
          " traits guarantee extra yields. The Hunter's equipped weaponry is also vital to his or her success; the daily yield is drastically reduced if the Hunter isn’t equipped with a knife and a suitable ranged weapon (crossbow, rifle, shotgun, .50 cal rifle). A Hunter without the Ammo Pack Trait also <strong>" +
          'depletes up to 10 units of ammunition</strong>' +
          " per day. All yields are paused if the ammo count for the Hunter's equipped weapon falls below 3.  <br>" +
          "<br> A Hunter's <em>final</em>" +
          " yield is also affected by the current saturation of nearby hunting locations, especially in Imogen's Barrow and Marston Swamps. <br>" +
          '<br>',
      );
      if (s.nathen === true) {
        html(
          '  The Hunter can process Skins into Leather and Raw meat into Food rations if his or her <strong>' +
            'Survival skill</strong> is 75+.  <br><br>' +
            ' Automated Raw meat &gt; Food ration conversion is currently  ',
        );
        if (s.nomeatco === undefined) {
          el('style', {}, () => {
            text(' \t\t.green a.link-internal {color: green;} \t');
          });
          el('div', { class: 'green' }, () => {
            action('ON.', () => {
              text('     ');
              s.nomeatco = true;
              text('     ');
              s.tutorial = 338;
              text('     ');
              popup('QuestTexts');
              text('     ');
            });
          });
        } else {
          el('div', { class: 'red' }, () => {
            action('OFF.', () => {
              text('     ');
              delete s.nomeatco;
              text('     ');
              s.tutorial = 338;
              text('     ');
              popup('QuestTexts');
              text('     ');
            });
          });
        }
        html('<br> Automated Skin &gt; Leather conversion is currently  ');
        if (s.noskinco === undefined) {
          el('style', {}, () => {
            text(' \t\t.green a.link-internal {color: green;} \t');
          });
          el('div', { class: 'green' }, () => {
            action('ON.', () => {
              text('     ');
              s.noskinco = true;
              text('     ');
              s.tutorial = 338;
              text('     ');
              popup('QuestTexts');
              text('     ');
            });
          });
        } else {
          el('div', { class: 'red' }, () => {
            action('OFF.', () => {
              text('     ');
              delete s.noskinco;
              text('     ');
              s.tutorial = 338;
              text('     ');
              popup('QuestTexts');
              text('     ');
            });
          });
        }
        text('  ');
      } else {
        html(
          '  The Hunter automatically turns Skins into Leather and Raw meat into Food rations if his or her <strong>' +
            'Survival skill</strong> is 75+. Automated Raw meat &gt; Food ration conversion is currently ',
        );
        if (s.nomeatco === undefined) {
          el('div', { class: 'green' }, () => {
            action('ON.', () => {
              s.nomeatco = true;
              s.tutorial = 338;
              popup('QuestTexts');
            });
          });
        } else {
          el('div', { class: 'red' }, () => {
            action('OFF.', () => {
              delete s.nomeatco;
              s.tutorial = 338;
              popup('QuestTexts');
            });
          });
        }
        text(' ');
      }
      html('<br><br><strong>BASE YIELD VALUE</strong><br>');
      el('li', {}, () => {
        html('<strong>Survival skill:</strong> ');
        if (t.surv >= 0) {
          el('div', { class: 'green' }, () => {
            text('+');
            show(t.surv, '_surv');
            text('.');
          });
        } else {
          el('div', { class: 'red' }, () => {
            show(t.surv, '_surv');
            text('.');
          });
        }
      });
      el('li', {}, () => {
        html('<strong>Traits:</strong> ');
        if (t.traits >= 0) {
          el('div', { class: 'green' }, () => {
            text('+');
            show(t.traits, '_traits');
            text('.');
          });
        } else {
          el('div', { class: 'red' }, () => {
            show(t.traits, '_traits');
            text('.');
          });
        }
      });
      if (t.npc.meleeweapon === 'knife') {
        html('<li><strong>Equipped knife:</strong> <div class="green">+5.</div></li>');
      } else {
        html('<li><strong>No equipped knife:</strong> <div class="red">-10.</div></li>');
      }
      text(' ');
      if (t.rangede === -1) {
        html('<li><strong>No ranged weapon:</strong> <div class="red">-65.</div></li>');
      }
      text(' ');
      if (t.rangede === 0) {
        html('<li><strong>Ranged weapon:</strong> <div class="red">-40.</div></li>');
      }
      text(' ');
      if (t.rangede === 1) {
        html('<li><strong>Ranged weapon:</strong> <div class="green">+5.</div></li>');
      }
      text(' ');
      if (t.rangede === 2) {
        html('<li><strong>Ranged weapon:</strong> <div class="green">+10.</div></li>');
      }
      text(' ');
      if (t.rangede > 2) {
        html('<li><strong>Ranged weapon:</strong> <div class="green">+15.</div></li>');
      }
      el('li', {}, () => {
        html('<strong>Total yield modifier:</strong> ');
        if (t.yield >= 0) {
          el('div', { class: 'green' }, () => {
            text('+');
            show(t.yield, '_yield');
            text('.');
          });
        } else {
          el('div', { class: 'red' }, () => {
            show(t.yield, '_yield');
            text('.');
          });
        }
      });
      html(
        '<br><strong>RISKS</strong><br>' +
          ' A Hunter also risks getting injured based on his or her equipment and skills <em>and</em>' +
          ' current City Control. Right now, ',
      );
      show(t.npc.girlnames, '_npc.girlnames');
      text(' injury risks are  ');
      if (t.dmg <= 5) {
        html('<div class="green">very low.</div>');
      } else if (t.dmg <= 14) {
        html('<strong>relatively low.</strong> ');
      } else if (t.dmg <= 24) {
        html('<div class="red">high!</div>');
      } else {
        html('<div class="red">extremely high!</div>');
      }
      el('li', {}, () => {
        html('<strong>Potential Health loss (max):</strong> ');
        if (t.dmg >= 1) {
          text('-');
        }
        show(t.dmg, '_dmg');
        text('.');
      });
      html(
        '<br><strong>OTHER EFFECTS</strong><br><li>' +
          "A daily 10% chance to increase the Hunter's Survival skill (cap: 100).</li>",
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 339) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- PALACE RATING -</h3></center><hr>' +
          ' You are able to generate Palace Rating Points through the presence of NPCs in your household, completed quests and other accomplishments. <br>' +
          '<br>' +
          ' Palace Rating is used to attend Senate meetings at The Old Courthouse (Palace District), which you can sway in your favor or affect in various ways by spending PR points as well as Influence and monetary bribes. <br>' +
          '<br><strong>MODIFIERS:</strong><li> <strong>NPCs with the Statesman Trait:</strong> +3/day.</li><li>' +
          ' <strong>NPCs with the Nobility Trait:</strong> +3/day.</li><li> <strong>' +
          'NPCs with Prestige 250+:</strong> +1/day.</li><li> <strong>NPCs with Fame 1,500+:</strong>' +
          ' +1/day.</li><li> <strong>Honorary Marshal Title:</strong> +5/day.</li><li> <strong>' +
          'State Academist Title:</strong> +3/day.</li><li> <strong>Lawmaker Title:</strong> +2/day.</li><li>' +
          ' <strong>Legislator Title:</strong> +5/day.</li><li> <strong>Senator Title:</strong> +10/day.</li>' +
          '<li> <strong>High Senator Title:</strong> +30/day.</li><li> <strong>' +
          'Completed the New World Order quest:</strong> +50/day.</li><li> <strong>' +
          'Completed the Slavemasters of Raana quest:</strong> +5/day.</li><li> <strong>' +
          'Influence 100,000+:</strong> +1/day.</li><li> <strong>Influence 500,000+:</strong> +1/day.</li><li>' +
          ' <strong>Influence 1,000,000+:</strong> +1/day.</li><li> <strong>Influence 10,000,000+:</strong>' +
          ' +3/day.</li><li><strong>Travelling First Class to USS Seneca:</strong> +75/trip. </li><li><strong>' +
          'Dine and wine or use the bar at The Orient:</strong> +~2/session.</li>',
      );
      el('li', {}, () => {
        html('<strong>Current Republic Standing:</strong> ');
        if (s.faction.ikaanos.standing >= 5) {
          text('+');
          show(s.faction.ikaanos.standing, '$faction.ikaanos.standing');
        } else {
          text('+0');
        }
        text('/day.');
      });
      el('li', {}, () => {
        html('<strong>Current Power Value:</strong> +');
        show(t.powerpal, '_powerpal');
        text('/day.');
      });
      html(
        '<br> If Republic Standing is 5+, your <em>current Standing</em>' +
          ' value is added to the daily Palace Rating pool. <br><br> If Power Value is 500+, 0.5% of your <em>' +
          'current Power Value</em> is added to the daily Palace Rating pool.  ',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 340) {
    text(' ');
    if (s.quest_smr === 7) {
      html(
        'A Senate envoy just delivered a summoning letter. The High Chancellor wishes to speak with me, in person. <br>' +
          '<br>' +
          " I've been ordered to board a shuttle at The Palace (Shuttle Station). I should head there as soon as possible. <br>" +
          '<br> The envoy told me <strong>not to be late</strong>' +
          '. I better stand ready at The Palace early tomorrow. ',
      );
    }
    text(' ');
    if (s.quest_smr === 8) {
      text(' ');
      if (s.quest_smrlate === undefined) {
        html(
          ' I should head to The Palace District immediately and board the shuttle to USS Seneca.<br><br>' +
            " If I'm not there before 9.30 am, I'll miss it. ",
        );
      } else {
        html(
          " I missed the fucking shuttle! The High Chancellor won't be happy about this.  <br><br>" +
            " I'll have to take next shuttle instead. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 12) {
      html(
        ' The Chancellor wants to me to speak with Arizona Adler and help her with some tasks.  <br><br>' +
          ' I can find Miss Adler at The Republic Palace. ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 13) {
      html(
        ' Arizona wants me to track down "The Sword of Edaren", a beryl-forged weapon of some kind. <br><br>' +
          ' I have no idea where it is. Maybe the historical society in Whitehaven could help me. ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 14) {
      html(
        ' I have the coordinates to The Edaren Temple, where the sword might be located. <br>' +
          '<div class="tex6px"><br></div>' +
          " I should assign a powerful crew and head over to Sewo's Bend (Red River Basin &gt; Kahill Outpost). <br>" +
          '<div class="tex6px"><br></div><strong><em>' +
          'Special scenes and interactions available if Stacey McClung is an assigned Follower!</em></strong>',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 15) {
      html(
        ' I have retrieved the sword and should bring it back to Arizona Adler (Palace District &gt; Republic Palace). <br>' +
          '<br> She usually hangs out in the Republic Gardens around 10 am to 6 pm. ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 16) {
      html(
        ' Arizona wants me to act as her guide in Ikaanos.  <br><div class="tex6px"><br></div>' +
          " She'll be waiting for me outside the gates of The Palace District in Crystal Heights. I can pick her up between 9am and 1pm (09:00-13:00). <br>" +
          '<div class="tex6px"><br></div> I can only bring <strong>ONE FOLLOWER</strong> for this mission. <br>' +
          '<div class="tex6px"><br></div><strong><em>' +
          'Special scenes and interactions available if Kansas Adler is an assigned Follower!</em></strong> ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr >= 17 && s.quest_smr <= 21) {
      html(" I'm currently on a tour with Arizona Adler. <br><br>");
      t.blockkansas = true;
    }
    text(' ');
    if (s.quest_smr >= 22 && s.quest_smr <= 25) {
      html(
        ' Arizona wants to meet at The Golden Dragon in a couple of days, discussing what happened and talk about my next mission. I should wait for a letter of invitation. <br>' +
          '<br>',
      );
      if (s.quest_smr === 22) {
        text('I should also read that letter I found on one of the raiders (Home pane > Library).');
      } else {
        text(
          "I've read a troubling letter that I found on one of the raiders. I'll have to discuss that with Arizona once we meet up again.",
        );
      }
      text(' ');
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 26) {
      html(
        " Arizona's servant, Chima, just sent a letter of invitation to The Golden Dragon in Crystal Hills. The dinner starts after 4 pm (16:00) tonight. <br>" +
          '<div class="tex6px"><br></div> Assigned Followers won\'t have access to our table. ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 27) {
      html(
        ' Arizona wants me to take the broken coilgun we found on the raiders to a Mr. Stephen Blackwell, who lives somewhere in Whitehaven. <br>' +
          '<br> I need to have Kansas Adler as an assigned Follower.  ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 28) {
      html(
        ' Stephen Blackwell gave us the name (Carl Weber) of a weapon researcher belonging to House Teresto. According to Kansas, Mr. Weber lives in the Palace District.  <br>' +
          '<br>',
      );
      if (s.smraria === undefined) {
        text(' I should brief Arizona about our latest findings before proceeding. ');
      } else {
        text(
          " I've briefed Arizona about Carl Weber. I should assign Kansas Adler as a Follower and head over to his house in The Palace District. ",
        );
      }
      text(' ');
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 29) {
      html(
        " I should report back to Arizona about what Mr. Weber said. Rebels? Maybe he's right. In that case, those rebels need to be put down. <br>" +
          '<br> I need to have Kansas Adler as an assigned Follower.  ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 30) {
      html(
        ' Ohio asked me to continue investigating what happened. He said I could talk to Louisiana at her house between 10 am and 6 pm tomorrow. <br>' +
          '<br> I should try and get some sleep. ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 31) {
      text(' Louisiana can be found at her house between 10 am and 6 pm. ');
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 32) {
      html(
        " Louisiana has supplied me with an encrypted storage device she copied from her husband's computer.  <br>" +
          '<br> I can use my home computer to hack it (Home &gt; Tech Module). ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 33) {
      html(
        ' I have successfully hacked the Weber Device. There are at least three dozen documents, ranging in topics from slave training to drug recipes. One document stands out, however, and could be of interest (Molecular Radionics III).  <br>' +
          '<br>  I can read its content in my Library (Home &gt; Library). ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 34) {
      text(
        ' The documents mentioned a laboratory in Watery Eyes. Maybe we could stake that out. I have to talk to Kansas about this. ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 35) {
      html(
        ' I should bring Kansas and <strong>ONE</strong>' +
          ' other Follower with me to Watery Eyes and investigate the secret Teresto Laboratory. Kansas knows where it is. ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 36) {
      html(
        " I've cleared the secret Teresto Lab in Watery Eyes. I should head back home and read the research materials I found before planning our next move. <br>" +
          '<br> (At Home &gt; Library &gt; Research Materials). ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 37) {
      text(
        " I've read the research materials found in House Teresto's Watery Eyes laboratory. I should contact Ohio Adler as soon as possible and update him about the situation. ",
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 38 || s.quest_smr === 39) {
      html(
        " I've turned in the evidence to Ohio Adler. He said an envoy will contact me in a couple of days.  <br>" +
          '<br> Move in and out of Redhaven to summon the envoy.  ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 40 || s.quest_smr === 41) {
      text(' I should head up to USS Seneca as soon as possible. I have to bring Kansas as an assigned Follower. ');
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr >= 42 && s.quest_smr <= 47) {
      html(
        " There's an imperial ball coming up in a week or two. I should wait for a letter of invitation. <br>" + '<br>',
      );
      t.blockkansas = true;
    }
    text(' ');
    if (s.quest_smr === 48) {
      text(' ');
      if (s.arriletter === true) {
        text('Arizona wants to meet me at The Palace gardens. ');
      } else {
        text("I've received a letter from Arizona. I should read it (Home > Mail icon).");
      }
      html('<br><br>');
      t.blockkansas = true;
    }
    text(' ');
    if (s.quest_smr === 49) {
      html(
        ' I have to prepare! The great imperial ball is scheduled for tomorrow. Arizona told me I could bring companions if they are of noble birth (Low Nobility or higher). <br>' +
          '<br><strong>Special scenes available for Louisiana, Leia and Aisha.</strong><br><br>',
      );
      t.blockkansas = true;
    }
    text(' ');
    if (s.quest_smr === 50) {
      text(" The Great Ball is scheduled for today. I should head over to The Republic Palace when I'm ready. ");
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 51) {
      html(
        ' A pleasure slave slipped me a short note with an address as I was walking out of the ball. <br><br>' +
          ' I can read the note by navigating to my Library. ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 52) {
      html(
        ' The note mentioned The Convay building in Watery Eyes. I know it as an old factory which is supposedly a well-known raider holdout. <br>' +
          '<br>' +
          " The girl obviously belongs to the servants of The Yellow Queen – one of Ikaanos' many infamous cults. Interesting. Are they somehow part of all this? <br>" +
          '<br> I need Kansas as an assigned Follower! ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 53) {
      text(" There's a coup happening! I should head to The Palace district immediately. ");
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 54) {
      text(' I must advance toward The Republic Palace and make sure Arizona is safe. ');
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 55) {
      text(
        " We've cleared most of the enemies from the palace. The coup leaders are gathering at Stokke Hills. We need to cut the head of The Serpent before they regain the initiative.  ",
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr === 56) {
      text(
        ' We\'ve cleared Stokke Hills. Ohio Adler, aka "The Serpent", is dead. I should bring the news to Mordecai (The Palace). ',
      );
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr >= 57 && s.quest_smr <= 62) {
      text(' I am about to marry Arizona Adler. ');
      t.daya = 62;
      t.daya -= s.quest_smr;
      html('<br><br>');
      if (t.daya === 0) {
        text(' The wedding is scheduled for today! I should head to The Palace as soon as possible. ');
      } else {
        text(' I should return to The Palace in ');
        show(t.daya, '_daya');
        text(' day(s). ');
      }
      text(' ');
      t.blockkansas = true;
      text(' ');
    }
    text(' ');
    if (s.quest_smr >= 10 && t.blockkansas !== true) {
      text(' ');
      if (s.npc.av48.state === 0) {
        html(
          ' The Chancellor has tasked me with hiring his infamous son, Kansas Adler.  <br><br>' +
            ' Mordecai didn’t mention it but having him assigned to my household would probably give me "benefits" on a political level. Failure to keep Kansas at my household will most likely have the opposite effect. ',
        );
      } else if (s.npc.av48.state >= 1) {
        text(" I've hired Kansas Adler. I should work on improving my standing (Affection) with my new mercenary. ");
      } else {
        text(" Kansas Adler is no more! The Chancellor won't be happy about this. Or… will he? ");
      }
      text('  ');
      if (s.haremlec <= 3 || s.haremlec === undefined) {
        html(
          '<br><br>' +
            "I should also honor Mordecai's hospitality by visiting his harem up at the observation deck <strong>" +
            '(4 visits required to unlock Chapter II)</strong>.',
        );
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.tutorial === 341) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- JESTER -</h3></center><hr>');
      show(t.girlname, '_girlname');
      text(' is a witty ');
      if (t.npc.sex === 0) {
        text('girl');
      } else {
        text('guy');
      }
      text(' who likes to joke around, always adding a flair of comedy to whatever situation ');
      if (t.npc.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' finds ');
      if (t.npc.sex === 0) {
        text('herself');
      } else {
        text('himself');
      }
      text(' in - mostly at the expense of ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' own personal integrity, either intentional or unintentional.  <br><br><strong>EFFECTS:</strong>');
      el('ul', {}, () => {
        html(
          '<li>' +
            'Non-Jaded NPCs participating in a Party (Pool and House Event parties) with a Jester gain an additional +2 Happiness modifier. Their Affection toward you is also increased by +1 (cap: Loving) <em>' +
            'if</em>' +
            " the Jester's Affection toward you is Amiable+. Their Anger is also decreased by one point.</li>",
        );
        el('li', {}, () => {
          text('A 50% chance to decrease Household Depravity (-1 point/day) if ');
          show(t.girlnames, '_girlnames');
          html(' Happiness is 60+ and <em>if</em> ');
          if (t.npc.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' not in a bonded state.');
        });
        html('<li>Immune to Household Depravity (Happiness loss).</li>');
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 342) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- MECHANIZED UNIT -</h3></center><hr>');
      show(t.girlname, '_girlname');
      html(' is a mechanized unit with limited interaction options.  <br><br><strong>EFFECTS:</strong>');
      el('ul', {}, () => {
        html(
          '<li>Inventory disabled.</li><li>' +
            'Excluded from most trait effects, household attributes and title scripts.</li><li>' +
            'This unit will be auto-unassigned as a Follower when the MC engages in most interior battle confrontations.</li>',
        );
        el('li', {}, () => {
          show(t.girlnames, '_girlnames');
          html(
            ' crew <em>may</em>' +
              ' participate in lectures, parties, training sessions and other events. Increasing the ',
          );
          show(t.girlname, '_girlname');
          text(" crew's Happiness and Affection toward the MC has the same effects as for regular NPCs.");
        });
        el('li', {}, () => {
          show(t.girlname, '_girlname');
          text(" adds a +20 Power Value modifier as long as it's assigned to the MC's Household.");
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 343) {
    t.affdown = t.npc.hate * 0.5;
    t.affdown = Math.round(t.affdown);
    if (t.affdown > 30) {
      t.affdown = 30;
    }
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- HATE -</h3></center><hr>');
      show(t.girlname, '_girlname');
      text(
        ' holds a long-lasting personal grudge against you due to various despicable deeds. As long as this trait is active, ',
      );
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' Affection toward you will significantly decrease each day. <br><br><strong>' +
          'Current hate level:</strong> ',
      );
      if (t.npc.hate <= 4) {
        text('Low');
      } else if (t.npc.hate <= 12) {
        text('Medium');
      } else if (t.npc.hate <= 29) {
        text('Strong');
      } else if (t.npc.hate <= 49) {
        text('Very strong');
      } else if (t.npc.hate <= 69) {
        text('Consumed');
      } else if (t.npc.hate <= 89) {
        text('Relentless');
      } else {
        text('Legendary');
      }
      html('. <br><br><strong>EFFECTS:</strong><li><strong>Anger:</strong> +2/day (if Hate is 2+, Cap: 10).</li>');
      el('li', {}, () => {
        html('<strong>Affection:</strong> -');
        show(t.affdown, '_affdown');
        text('/day.');
      });
      html(
        '<li>+1 Household Demoralization/day (if Hate is 10+).</li><br>' +
          ' This trait has a 5% chance of decreasing by one point per day. If ',
      );
      show(t.girlname, '_girlname');
      html(' has the Submissive Trait or WILLPOWER below 1, that chance is instead 10%. <br><br>');
      el('center', {}, () => {
        html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
        el('div', { class: 'padd70right' }, () => {
          el('meter', { class: 'traitmeter left', value: String(t.npc.hate), min: '2', max: '100' });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 344) {
    text(' ');
    if (s.mcsenateask >= 1) {
      text(" I've been asked by a political envoy to initiate  ");
      el('strong', {}, () => {
        text(' ');
        if (s.mcsenateask === 1) {
          text('a Pro-CTM proposition');
        }
        text(' ');
        if (s.mcsenateask === 2) {
          text('a Military (-) proposition');
        }
        text(' ');
        if (s.mcsenateask === 3) {
          text('a Market (+) proposition');
        }
        text(' ');
        if (s.mcsenateask === 4) {
          text('an Anti-CTM proposition');
        }
        text(' ');
        if (s.mcsenateask === 5) {
          text('an Anti-Corruption proposition');
        }
        text(' ');
        if (s.mcsenateask === 6) {
          text('a Pro-Corruption proposition');
        }
        text(' ');
      });
      html(
        " at The Senate. He said I'll be rewarded handsomely if it's successfully ratified. <br><br>" +
          ' This offer is only valid for another ',
      );
      show(s.mcsenateask3, '$mcsenateask3');
      text(' days. ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 345) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- SGPD OFFICER -</h3></center><hr>');
      if (t.npc.dayblock === 34) {
        show(t.girlname, '_girlname');
        text(
          ' has an active Police Officer assignment at the SkyGuard Police Department, working the Redhaven-Hamilton and Westside areas.',
        );
      } else {
        text(
          'This NPC has an available position at the SkyGuard Police Department, covering the Redhaven-Hamilton-Westside area.',
        );
      }
      html('<br><br><strong>EFFECTS:</strong>');
      el('ul', {}, () => {
        if (t.npc.girlid === 50) {
          el('li', {}, () => {
            html(
              "Doesn't require a Salary – only food and lodgings – as long as this trait is active and <em>if</em> ",
            );
            show(t.girlname, '_girlname');
            text(' is assigned to the SGPD.');
          });
        }
        el('li', {}, () => {
          show(t.girlnames, '_girlnames');
          text(' Guard Pool value (');
          show(t.myguard, '_myguard');
          text(
            ') is automatically added to your Household Guard Strength when assigned as an SGPD officer (NPC Menu >' +
              ' Jobs > City Assignments).',
          );
        });
        html(
          '<li>A 3% daily chance to increase Prestige (cap: 100).</li><li>' +
            'A 10% daily chance to increase either the Ranged or Melee combat skill (cap: 90).</li><li>' +
            'A 10% daily chance to increase STAMINA (cap: 90).</li><li>' +
            'A 10% daily risk of being inflicted DAMAGE based on City Control (max: -30 HP).</li>',
        );
        el('li', {}, () => {
          text('Unique dialogues and event texts when interacting with ');
          show(t.girlname, '_girlname');
          text('.');
        });
      });
      text(' This trait is decreased by one point per day if ');
      show(t.girlname, '_girlname');
      text(' is assigned to another job. ');
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(' SGPD assignment and all trait effects are permanently terminated if this Trait reaches zero. ');
      if (t.npc.girlid === 50 && s.quest_ellen >= 10) {
        html(
          '<br><br> Ellen receives noticeable <strong>Happiness (-25)</strong> and <strong>' +
            'Affection (-10)</strong> drops if she ends up getting terminated from her job <em>again</em>.  ',
        );
      }
      html('<br><br><strong>Target Salary upon termination:</strong> $35/day. <br><br>');
      el('center', {}, () => {
        html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
        el('div', { class: 'padd70right' }, () => {
          el('meter', { class: 'traitmeter left', value: String(t.npc.traitsky), min: '1', max: '100' });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 346) {
    t.base2 = s.manipulate;
    t.base2 += s.masterint;
    t.base2 += s.mastercharm;
    t.base2 /= 3;
    t.base2 = Math.round(t.base2);
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- THE SENATE (BASE CHANCE) -</h3></center><hr>' +
          ' There are many factors involved when calculating your chances at succeeding with a proposition.  <br>',
      );
      el('ul', {}, () => {
        el('li', {}, () => {
          html('<strong>(INT+CHARISMA+Manipulate)/3.</strong> (Current modifier: +');
          show(t.base2, '_base2');
          text(').');
        });
        el('li', {}, () => {
          html('<strong>Power Value.</strong> (Current modifier: ');
          if (t.pow >= 0) {
            text('+');
          }
          show(t.pow, '_pow');
          text(').');
        });
        el('li', {}, () => {
          html('<strong>Influence.</strong> (Current modifier: ');
          if (t.credy >= 0) {
            text('+');
          }
          show(t.credy, '_credy');
          text(').');
        });
        el('li', {}, () => {
          html('<strong>Accumulated Palace Rating.</strong> (Current modifier: ');
          if (t.palcredy >= 0) {
            text('+');
          }
          show(t.palcredy, '_palcredy');
          text(').');
        });
        el('li', {}, () => {
          html('<strong>Senate ranking.</strong> (Current modifier: ');
          if (t.rankgive >= 0) {
            text('+');
          }
          show(t.rankgive, '_rankgive');
          text(').');
        });
        el('li', {}, () => {
          html('<strong>Difficulty adjustment.</strong> (Current modifier: -');
          show(t.diffbase, '_diffbase');
          text(').');
        });
        el('li', {}, () => {
          html('<strong>Dissidence.</strong> (Current modifier: +');
          show(s.senatedis, '$senatedis');
          text(').');
        });
        el('li', {}, () => {
          html('<strong>Hygiene and appearance.</strong> (Current modifier: ');
          if (t.dirtbase === undefined) {
            text('+0');
          } else {
            show(t.dirtbase, '_dirtbase');
          }
          text(').');
        });
        html(
          '<li><strong>Quest boosters.</strong></li><li><strong>Bribes and additional Influence spent.</strong>' +
            '</li>',
        );
      });
      html(
        ' The Base chance is <em>further</em>' +
          " modified by the proposition's difficulty level. The difficulty level varies based on current City Attributes and other aspects such as a faction's Power Value or its number of active soldiers.  <br>" +
          '<br>' +
          " For instance, it's harder to propose Military (-) propositions during invasion events or when Control is low. You'd also receive a large penalty to Pro Corruption proposals if City Corruption is below 25.  ",
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 347) {
    text(' ');
    if (s.quest_ellen === 1) {
      html(
        " Ellen's done most of the work tracking down whomever is responsible for her parents' death. <br>" +
          '<br>' +
          " She's provided me with evidence there's a ring of forgers working out of Procoms but that we'd do best to speak with Lt. Heyes at the Skyguard PD in Hamilton to update ourselves about the situation before doing anything. <br>" +
          '<br> I need to have Ellen assigned as a Follower throughout this quest. ',
      );
    }
    text(' ');
    if (s.quest_ellen === 2) {
      html(
        " I've talked to Lt. Heyes about the ring of forgers in Procoms. <br><br>" +
          ' He advised us against the "guns blazing" approach. Maybe I can ask my contact at Kymanto Hall about this. They should be really interested considering it\'s basically a scheme to take them out.  ',
      );
      if (s.courtxp >= 10) {
        html(
          '<br><br>' +
            ' I can also reveal my suspicions in front of The Senate and propose military actions against this "officially rogue" organization. ( Propose &gt; Forgers (-) ). ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.quest_ellen === 3) {
      html(
        ' Mr. Kiduro has tasked me in taking out the forgers in Procoms. It must be done after 9 pm, when the SG Patrol leaves the area.  <br>' +
          '<br> I need Ellen as an assigned Follower during the strike. ',
      );
    }
    text(' ');
    if (s.quest_ellen === 9) {
      text(' The forgers are no longer operating in Ikaanos. ');
      if (s.tookellen === true) {
        html(
          "I'll make sure to drop the evidence at my guard tower when returning home <strong>" +
            '(no action required)</strong>.',
        );
      }
      html('<br><br> Ellen will be ready to assume her job at SGPD tomorrow');
      if (s.tookellen === true) {
        text(' - if Mr. Kiduro stays true to his words');
      } else {
        text(' - as soon as my passed bill is officially enacted');
      }
      html('. <br><br> I should go home and get to bed, hoping that tomorrow brings some good news. ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 348) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- DIRECT EARTH LINEAGE -</h3></center><hr>');
      show(t.girlnames, '_girlnames');
      text(' father or mother was born and raised on Earth, providing ');
      if (t.npc.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      html(
        ' with a direct link to the cradle of humanity, be it through anecdotes or special customs that are rarely seen in Ikaanos today.  <br>' +
          '<br> It is highly likely ',
      );
      show(t.girlname, '_girlname');
      html(' has prolonged her life using Revital. <br><br><strong>EFFECTS:</strong>');
      el('ul', {}, () => {
        html(
          '<li>A 5% daily chance to increase Prestige (cap: 2,000).</li><li>' +
            'A +25 chance modifier when educating assigned pupils (Academics skill).</li><li>' +
            'Decreases Taint by one point per day.</li>',
        );
        el('li', {}, () => {
          text('Unique dialogues and event texts when interacting with ');
          show(t.girlname, '_girlname');
          text('.');
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 349) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- THREESOME ACCEPTANCE -</h3></center><hr>');
      show(t.girlnames, '_girlnames');
      html(' willingness to participate in a threesome is modified by the following attributes: <br><br>');
      el('li', {}, () => {
        html('<strong>Corruption:</strong> +');
        show(t.npc.likesadist, '_npc.likesadist');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Willpower:</strong> -');
        show(t.npc.willpower, '_npc.willpower');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Lesbian Devotion:</strong> +');
        show(t.npc.lesbian, '_npc.lesbian');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Affection:</strong> ');
        if (t.fromaff >= 0) {
          text('+');
        }
        show(t.fromaff, '_fromaff');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Perverted Trait:</strong> ');
        if (t.npc.traitperv >= 51) {
          text('+20');
        } else {
          text('+0');
        }
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Corruption 60+ or WILLPOWER below 5 threshold:</strong> +');
        show(t.fromthres, '_fromthres');
        text('.');
      });
      html('<li><strong>Base modifier:</strong> -60. </li>');
      el('li', {}, () => {
        html('<strong>Current willingness:</strong> ');
        show(s.chance, '$chance');
        text('. ');
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 350) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- BROKEN -</h3></center><hr>');
      show(t.girlnames, '_girlnames');
      html(' mind is  <strong>EFFECTS</strong><br>');
      el('li', {}, () => {
        html('<strong>Corruption:</strong> +');
        show(t.npc.likesadist, '_npc.likesadist');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Willpower:</strong> -');
        show(t.npc.willpower, '_npc.willpower');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Lesbian Devotion:</strong> +');
        show(t.npc.lesbian, '_npc.lesbian');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Affection:</strong> ');
        if (t.fromaff >= 0) {
          text('+');
        }
        show(t.fromaff, '_fromaff');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Perverted Trait:</strong> ');
        if (t.npc.traitperv >= 51) {
          text('+20');
        } else {
          text('+0');
        }
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Corruption 60+ or WILLPOWER below 5 threshold:</strong> +');
        show(t.fromthres, '_fromthres');
        text('.');
      });
      html('<li><strong>Base modifier:</strong> -60. </li>');
      el('li', {}, () => {
        html('<strong>Current willingness:</strong> ');
        show(s.chance, '$chance');
        text('. ');
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 351) {
    el('div', { id: 'wrapper2' }, () => {
      html("<center><h3>- THE SWALLOW -</h3></center><hr> While under the tutorship of USS Seneca's Mistresses, ");
      show(t.girlname, '_girlname');
      html(
        ' has been subjected to unfathomable acts of depravity. These acts have bestowed her with many new insights and border-breaking abilities. <br>' +
          '<br><strong>EFFECTS</strong><ul> <li><strong>Sexual skills cap:</strong> 180.</li> <li><strong>' +
          'Corruption cap:</strong> 150.</li> <li><strong>STAMINA cap:</strong> 150.</li> <li><strong>' +
          'Household Corruption:</strong> +2/day.</li> <li><strong>WILLPOWER:</strong>' +
          ' -1/day (33% chance), down to a minimum of 5.</li> <li>A +50 chance bonus when pleasing the <em>' +
          'other</em> female participant during threesomes.</li> </ul>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 352) {
    el('div', { id: 'wrapper2' }, () => {
      html("<center><h3>- MOTHER'S CALL -</h3></center><hr>");
      show(t.girlname, '_girlname');
      html(
        ' finds fulfillment in the process of childbirth. This involves both <em>being</em>' +
          ' pregnant and raising offspring. <br><br><strong>EFFECTS</strong><ul> <li><strong>' +
          'On Totalube:</strong> -2 Happiness/day (down to a minimum of 40).</li> <li><strong>' +
          'No Totalube:</strong>' +
          ' +1 Happiness/day and +1 Affection/day (cap: Loving) if her vaginal semen counter is at least +2.</li>' +
          ' <li><strong>Is pregnant:</strong>' +
          ' +2 Happiness/day, -1 Anger/day and +2 Affection/day (cap: Soulmate).</li> <li>' +
          '+15 Happiness and +15 Affection when giving birth.</li> <li>' +
          '25% chance of dropping (-1/day) Anal and Oral Disposition values down to a minimum of 40.</li> <li>' +
          '+1 Happiness/day and +1 Affection/day (cap: Undying) if assigned as Nanny to a Nursery that houses her own offspring.</li>' +
          ' </ul>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 353) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- THE WHITE HERALD -</h3></center><hr>');
      if (s.gym1 >= -5) {
        html(' <strong>THE GYMNASIUM</strong><br><strong>Days until semi finals:</strong> ');
        if (s.gym1 <= 0 && s.gym2 >= 1) {
          html('<div class="green">Today!</div>');
        } else {
          show(s.gym1, '$gym1');
          text('.');
        }
        html('<br><strong>Days until grand finals:</strong> ');
        if (s.gym2 <= 0) {
          html('<div class="green">Today!</div>');
        } else {
          show(s.gym2, '$gym2');
          text('.');
        }
        html('<br><br>');
      }
      text(' ');
      if (s.courtxp >= 1) {
        html(' <strong>THE SENATE</strong><br><strong>Next meeting:</strong>  ');
        if (s.courtday === 0) {
          html('<div class="green">Today!</div> (between ');
          if (s.clock === 1) {
            text('13:00 and 18:00');
          } else {
            text('1 pm and 6 pm');
          }
          text(').');
        } else {
          text('In ');
          show(s.courtday, '$courtday');
          text(' day');
          if (s.courtday >= 2) {
            text('s');
          }
          text('.');
        }
        html('<br><br>');
      }
      text(' ');
      if (s.apodays >= 0) {
        html(' <strong>APOSTOLIC COUNCIL</strong><br><strong>Next meeting:</strong>  ');
        if (s.apodays === 0) {
          html('<div class="green">Today!</div> (between ');
          if (s.clock === 1) {
            text('15:00 and 17:00');
          } else {
            text('3 pm and 5 pm');
          }
          text(').');
        } else {
          text('In ');
          show(s.apodays, '$apodays');
          text(' day');
          if (s.apodays >= 2) {
            text('s');
          }
          text('.');
        }
        html('<br><br>');
      }
      text(' ');
      if (s.irontask1 >= 2 && s.mcrel.faith === 5) {
        html(
          ' <strong>CALL TO ARMS!</strong><br>' +
            ' CTM Zealots have been spotted assembling in Silfren Woods! Eliminate them and uphold the honor of the Church. <br>' +
            '<br>',
        );
      }
      text(' ');
      if (s.faction.viking.standing >= 1 && s.quest_aes1 >= 1) {
        html(' <strong>AESIR FEAST</strong><br>');
        if (s.aesfeastdone >= 2) {
          text(' The next feast at Odensborg is held in ');
          el('strong', {}, () => {
            show(s.aesfeastdone, '$aesfeastdone');
            text(' days');
          });
          text('! ');
        } else if (s.aesfeastdone >= 1) {
          html(' The next feast at Odensborg is scheduled for <strong>tomorrow</strong>! ');
        } else {
          text(' The next feast at Odensborg is happening today at ');
          el('strong', {}, () => {
            if (s.clock === 1) {
              text('18:00');
            } else {
              text('6 PM');
            }
          });
          text('! ');
        }
        html('<br><br>');
      }
      text(' ');
      if (s.sawcrystal === true) {
        text(' ');
        t.femcryst = s.sats.crystal;
        text(' ');
        t.femcryst += s.sats.fem;
        text(' ');
        t.malecryst = s.sats.crystal;
        text(' ');
        t.malecryst += s.sats.male;
        text(' ');
        t.femwat = s.sats.watery;
        text(' ');
        t.femwat += s.sats.fem;
        text(' ');
        t.malewat = s.sats.watery;
        text(' ');
        t.malewat += s.sats.male;
        text(' ');
        t.femwat /= 2;
        t.malewat /= 2;
        t.femcryst /= 2;
        t.malecryst /= 2;
        html(' <strong>SLAVE MARKET SUPPLY</strong><br><strong>Crystal Heights (Females):</strong> ');
        if (t.femcryst <= 19) {
          html('<div class="green">Very low (+20%)!</div>');
        } else if (t.femcryst <= 34) {
          html('<div class="green">Low (+10%)!</div>');
        } else if (t.femcryst <= 79) {
          text('Normal (+0%).');
        } else if (t.femcryst <= 119) {
          html('<div class="red">High (-25%)!</div>');
        } else {
          html('<div class="red">Saturated (-50%)!</div>');
        }
        html('<br><strong>Crystal Heights (Males):</strong> ');
        if (t.malecryst <= 19) {
          html('<div class="green">Very low (+20%)!</div>');
        } else if (t.malecryst <= 34) {
          html('<div class="green">Low (+10%)!</div>');
        } else if (t.malecryst <= 79) {
          text('Normal (+0%).');
        } else if (t.malecryst <= 119) {
          html('<div class="red">High (-25%)!</div>');
        } else {
          html('<div class="red">Saturated (-50%)!</div>');
        }
        html('<br><strong>Watery Eyes (Females):</strong> ');
        if (t.femwat <= 19) {
          html('<div class="green">Very low (+20%)!</div>');
        } else if (t.femwat <= 34) {
          html('<div class="green">Low (+10%)!</div>');
        } else if (t.femwat <= 79) {
          text('Normal (+0%).');
        } else if (t.femwat <= 119) {
          html('<div class="red">High (-25%)!</div>');
        } else {
          html('<div class="red">Saturated (-50%)!</div>');
        }
        html('<br><strong>Watery Eyes (Males):</strong> ');
        if (t.malewat <= 19) {
          html('<div class="green">Very low (+20%)!</div>');
        } else if (t.malewat <= 34) {
          html('<div class="green">Low (+10%)!</div>');
        } else if (t.malewat <= 79) {
          text('Normal (+0%).');
        } else if (t.malewat <= 119) {
          html('<div class="red">High (-25%)!</div>');
        } else {
          html('<div class="red">Saturated (-50%)!</div>');
        }
        html('<br><br>');
      }
      html(' <strong>CITY REPORT</strong><br>');
      el('li', {}, () => {
        html('<strong>Control:</strong> ');
        show(s.faction.ikaanos.control, '$faction.ikaanos.control');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Prosperity:</strong> ');
        show(s.faction.ikaanos.prosp, '$faction.ikaanos.prosp');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Corruption:</strong> ');
        show(s.faction.ikaanos.corruption, '$faction.ikaanos.corruption');
        text('.');
      });
      el('li', {}, () => {
        html('<strong>Liberty:</strong> ');
        show(s.faction.ikaanos.lib, '$faction.ikaanos.lib');
        text('.');
      });
      html('<br>');
      t.raanaPolState = setup.raanaEnsurePolitics();
      t.raanaPolReport = t.raanaPolState.lastPoliticsReport;
      if (
        setup.raanaModuleEnabledV16146('house_politics') &&
        t.raanaPolReport !== null &&
        t.raanaPolReport.results !== undefined &&
        t.raanaPolReport.day === s.days
      ) {
        html(" <strong>LAST NIGHT'S POLITICAL CHANGE</strong><br>");
        el('li', {}, () => {
          html('<strong>Control:</strong> ');
          if (t.raanaPolReport.results.control.direction >= 1) {
            html('<span class="green">+1</span>');
          } else {
            html('<span class="red">-1</span>');
          }
          text('.');
        });
        el('li', {}, () => {
          html('<strong>Prosperity:</strong> ');
          if (t.raanaPolReport.results.prosperity.direction >= 1) {
            html('<span class="green">+1</span>');
          } else {
            html('<span class="red">-1</span>');
          }
          text('.');
        });
        el('li', {}, () => {
          html('<strong>Corruption:</strong> ');
          if (t.raanaPolReport.results.corruption.direction >= 1) {
            html('<span class="green">+1</span>');
          } else {
            html('<span class="red">-1</span>');
          }
          text('.');
        });
        el('li', {}, () => {
          html('<strong>Liberty:</strong> ');
          if (t.raanaPolReport.results.liberty.direction >= 1) {
            html('<span class="green">+1</span>');
          } else {
            html('<span class="red">-1</span>');
          }
          text('.');
        });
        html('<br>');
      }
      text(' ');
      if (s.lakewar >= 2 && s.lakewar <= 7) {
        html(
          '<br><div class="red"><strong>ONGOING CONFLICT!</strong></div><br>' +
            ' Ikaanos is currently involved in a serious military conflict with the Prometheus Confederation.  <br>',
        );
        el('li', {}, () => {
          html('<strong>Current phase:</strong> ');
          show(s.lakewar, '$lakewar');
          text('/8.');
        });
        html('<li><strong>Effects:</strong> Increased spawn chance (pirates).</li>');
      }
      text(' ');
      if (s.redtidewar >= 2 && s.redtidewar <= 6) {
        html(
          '<br><div class="red"><strong>ONGOING CONFLICT!</strong></div><br>' +
            ' Ikaanos is currently being attacked by members of The Red Tide.  <br>',
        );
        el('li', {}, () => {
          html('<strong>Current phase:</strong> ');
          show(s.redtidewar, '$redtidewar');
          text('/7.');
        });
      }
      text(' ');
      if (s.diff >= 2 && s.noraiders === undefined && s.raidch !== undefined) {
        html("<br><strong>RAID REPORTS</strong><br><strong>Last night's Household Raid roll:</strong> ");
        if (s.raidch >= 2) {
          el('div', { class: 'green' }, () => {
            text('+');
            show(s.raidch, '$raidch');
            text('.');
          });
          html('<br><br>');
          if (s.raidch === 999) {
            html(
              '<em><strong>' +
                'A raiding party bound for your household was intercepted and driven off by the men of Marston Fort last night!</strong>' +
                '</em>',
            );
          } else {
            text('Everything was relatively calm last night.');
          }
        } else {
          el('div', { class: 'red' }, () => {
            show(s.raidch, '$raidch');
            text('.');
          });
          html('<br><br><em><strong>You were attacked by raiders last night!</strong></em>');
        }
        text(' ');
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 354) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- MAYOR OF IKAANOS -</h3></center><hr>');
      if (t.npc.traitmayor <= 99) {
        text(' ');
        show(t.girlname, '_girlname');
        html(
          " is currently studying to become the Mayor of Ikaanos. She'll unlock a new City Assignment (Mayor) once these prerequisites are met: <br>" +
            '<br><li><strong>INTELLIGENCE:</strong> 90+.</li><li><strong>Administration:</strong> 120+.</li><li>' +
            '<strong>Academics:</strong> 90+.</li><br> The title is currently held by Utah Adler. ',
        );
      } else {
        html(
          '<div class="row"> <div class="questright padd70left future tex18px"> <strong>Daily income:</strong>' +
            ' None<br> <strong>Hours:</strong> 8 a.m. to 4 p.m.<br> </div> <div class="questleft future tex18px">' +
            ' <strong>Age:</strong> 18+<br> <strong>Status:</strong> Paragon or Wife<br> <strong>Risks:</strong>' +
            ' <div class="green">Low</div> </div> </div><br> All prerequisites have been met for ',
        );
        show(t.girlname, '_girlname');
        html(' to ascend the throne as Mayor of Ikaanos (City assignments &gt; Mayor). <br><br>');
        t.cor = s.faction.ikaanos.control;
        t.cor /= 10;
        t.cor += 4;
        t.cor = Math.round(t.cor);
        t.wear = 0;
        t.he = 0;
        t.hap = 0;
        if (s.npc.av52.analwear >= 50) {
          t.cor -= 2;
          t.wear += 2;
          text(' ');
        }
        if (s.npc.av52.pussywear >= 50) {
          t.cor -= 2;
          t.wear += 2;
          text(' ');
        }
        if (s.npc.av52.oralwear >= 50) {
          t.cor -= 2;
          t.wear += 2;
          text(' ');
        }
        if (s.npc.av52.analwear >= 70) {
          t.cor -= 2;
          t.wear += 2;
          text(' ');
        }
        if (s.npc.av52.pussywear >= 70) {
          t.cor -= 2;
          t.wear += 2;
          text(' ');
        }
        if (s.npc.av52.oralwear >= 70) {
          t.cor -= 2;
          t.wear += 2;
          text(' ');
        }
        if (s.npc.av52.whipmarks >= 15) {
          t.cor -= 2;
          t.wear += 2;
          text(' ');
        }
        if (s.npc.av52.whipmarks >= 35) {
          t.cor -= 2;
          t.wear += 2;
          text(' ');
        }
        if (s.npc.av52.whipmarks >= 75) {
          t.cor -= 2;
          t.wear += 2;
          text(' ');
        }
        if (s.npc.av52.whipmarks >= 100) {
          t.cor -= 2;
          t.wear += 2;
          text(' ');
        }
        if (s.npc.av52.health <= 15) {
          t.cor -= 4;
          t.he += 4;
          text(' ');
        }
        if (s.npc.av52.health <= 25) {
          t.cor -= 2;
          t.he += 2;
          text(' ');
        }
        if (s.npc.av52.happiness >= 100) {
          t.cor += 2;
          t.hap += 2;
          text(' ');
        }
        if (s.npc.av52.happiness <= 39) {
          t.cor -= 2;
          t.hap -= 2;
          text(' ');
        }
        if (s.npc.av52.happiness <= 39) {
          t.cor -= 4;
          t.hap -= 4;
          text(' ');
        }
        if (t.cor < 0) {
          t.cor = 0;
        }
        html(' City effects chances are dependent on the <em>current</em> City Control Attribute (');
        show(s.faction.ikaanos.control, '$faction.ikaanos.control');
        text(
          "). A higher Control Attribute increases chances to affect various City Attributes. Chances are also affected by Arizona's sexual wear",
        );
        if (t.wear >= 1) {
          el('div', { class: 'red' }, () => {
            text('(-');
            show(t.wear, '_wear');
            text(')');
          });
        }
        text(', Health');
        if (t.he >= 1) {
          el('div', { class: 'red' }, () => {
            text('(-');
            show(t.he, '_he');
            text(')');
          });
        }
        text(' and Happiness');
        if (t.hap >= 1) {
          el('div', { class: 'green' }, () => {
            text('(+');
            show(t.hap, '_hap');
            text(')');
          });
        }
        if (t.hap < 0) {
          el('div', { class: 'red' }, () => {
            text('(');
            show(t.hap, '_hap');
            text(')');
          });
        }
        text('. ');
        if (t.npc.willpower <= 14) {
          html('<br><br>Low WILLPOWER (&lt;15) effect is currently active <div class="red">(-5)</div>!');
          t.cor -= 5;
        }
        html(
          '<br><br><strong>EFFECTS (if assigned):</strong><br><li>+1 Prestige per day.</li><li>' +
            'A 25% chance to increase WILLPOWER by one point per day (cap: 90).</li>',
        );
        el('li', {}, () => {
          text('A ');
          show(t.cor, '_cor');
          text('% chance to increase City Corruption (cap: 75), if ');
          show(t.girlnames, '_girlnames');
          text(' Corruption is 80+.');
        });
        el('li', {}, () => {
          text('A ');
          show(t.cor, '_cor');
          text('% chance to decrease City Liberty (minimum: 15), if ');
          show(t.girlnames, '_girlnames');
          text(' has the Dominant Trait or Kindness below 30.');
        });
        el('li', {}, () => {
          text('A ');
          show(t.cor, '_cor');
          text('% chance to increase City Prosperity (cap: 75).');
        });
        el('li', {}, () => {
          text('A ');
          show(t.cor, '_cor');
          text('% chance to increase City Power by 5-25 points per day.');
        });
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 355) {
    text(' ');
    if (s.quest_catho3 === 1) {
      text(' I can find Archivist Dember at The Holy Virgin > Faction (tasks). ');
    }
    text(' ');
    if (s.quest_catho3 === 2) {
      text(
        ' I should head to The Town Hall (Census) and read more about this Derrik Hansen, who supposedly bought the helmet of Charlemagne. ',
      );
    }
    text(' ');
    if (s.quest_catho3 === 3) {
      text(' Derrik Hansen lives at Emperor Road Apartments in Crystal Heights. ');
    }
    text(' ');
    if (s.quest_catho3 === 4) {
      html(
        " The Mad Preacher at Preacher's Pond is currently in possession of The Helmet of Charlemagne, according to Mr. Hansen, its former owner. <br>" +
          "<br>I should go speak to this so-called warlord and see if there's any way I can get it back.  ",
      );
    }
    text(' ');
    if (s.quest_catho3 === 5) {
      text(
        ' The Mad Preacher is willing to sell the helmet for $50,000 (Preacher Hall >' +
          ' Buy relic).  I can also trade it for a Christian slave girl (Age 25 or younger, Devotion 30+). Initiate the trade by navigating to "NPC Menu>' +
          'Actions>Preacher". ',
      );
    }
    text(' ');
    if (s.quest_catho3 === 6) {
      text(
        ' I have the Helmet of Charlemagne in my possession. I should head over to The Holy Virgin and return it to its rightful owners (Holy Virgin >' +
          ' Faction (tasks) > The Relic). ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 356) {
    html(
      '<div id="wrapper2"> <center><h3>- FALL OF A GUILDED HOUSE -</h3></center> <hr>' +
        ' Our Great Chancellor has once again swept his hand of justice over those who oppose the sacred order within our holy Republic. <br>' +
        '<br>' +
        ' House Decaro, made up of a throng of attention-seeking and corrupted families, has been dissolved after a series of arrests. Its head, Malcolm Hawk, has been sentenced to execution, while his vassals, Tamea Dolcaar, Buck Swanson and Derrik Hansen have been ordered to pay a fine of $10,000,000, in addition to issuing a public apology.   <br>' +
        '<br> <em> <strong>Janice Jerkins</strong><br> Emerald City News. </em> </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 357) {
    text(' ');
    if (s.quest_catho4 === 1) {
      text(
        'Baltazar Drake, the old commander of The Catholic Militia, needs to return to his duties. I can find him at the tavern in Hamah Bay.',
      );
    }
    text(' ');
    if (s.quest_catho4 === 2) {
      html(
        'Baltazar Drake told me about the gruesome murder of his son, Jasper Drake. <br><br>' +
          " Maybe he'll be easier to convince if I get that ring back from the hands of Ken Brayden, a local crime lord operating from The Docks. I've heard about Brayden before. He runs an old strip-club that he took over a couple of years ago. While he's probably paying a hefty freebooter's holding, the Skyguard would probably not care if I took him out. ",
      );
    }
    text(' ');
    if (s.quest_catho4 === 3) {
      text(' Ken Brayden is willing to part with the ring if I bring him ');
      if (s.mctraitpin >= 100) {
        text('$3,000.');
      } else {
        text("$50,000. Outrageous. He's obviously playing with The Mother Church.");
      }
      html('<br><br> I can find him at the usual place at The Docks. ');
    }
    text(' ');
    if (s.quest_catho4 === 4) {
      text(
        " I managed to acquire Jasper's ring. It should be easier to persuade Baltazar to rejoin the church. I can still find him at the tavern in Hamah bay. ",
      );
    }
    text(' ');
    if (s.quest_catho4 === 5) {
      text(
        " I've killed Ken Braylen. It should be much easier to persuade Baltazar to rejoin the church. I can still find him at the tavern in Hamah bay. ",
      );
    }
    text(' ');
    if (s.quest_catho4 === 6) {
      text(
        " I've managed to persuade Baltazar Drake to rejoin The Church. I should speak with Father Marinelli as soon as I get back to Ikaanos (Holy Virgin >" +
          ' Faction Tasks > The Knight). ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 358) {
    html(
      '<div id="wrapper2"> <center><h3>- POWER VALUE -</h3></center> <hr>' +
        ' Power Value is an indication of the overall influence, military might and reverence of your Household. <br>' +
        '<br>' +
        ' The Power Value Attribute can be used to persuade raider gangs, political adversaries and opens up special ways to complete certain quests. It can also boost your attempts when manipulating or courting household NPCs.  </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 359) {
    text(' ');
    if (s.quest_catho5 === 1) {
      html(
        ' Father Devereaux tasked me with breaking into an old SWG bunker in Stokke Hills and recover a batch of GMO seeds.  <br>' +
          '<br> I need to defeat nearby raider gangs to gain access. ',
      );
    }
    text(' ');
    if (s.quest_catho5 === 2) {
      html(" I have recovered the seeds. <br><br> Let's bring Father Devereaux the good news. ");
    }
    text(' ');
    if (s.quest_catho5 === 3) {
      text(
        ' Father Devereaux tasked me with delivering the seeds to Bishop Lavigne. I can find him at Arvannis, north of Darkmere. ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 360) {
    t.faccor = s.faction.christian.depravity;
    t.faccor *= 3;
    el('div', { id: 'wrapper2' }, () => {
      el('center', {}, () => {
        el('h3', {}, () => {
          text('- IRON ');
          if (t.npc.sex === 0) {
            text('SQUIRE');
          } else {
            text('KNIGHT');
          }
          text(' -');
        });
      });
      html('<hr>');
      if (t.npc.sex === 0) {
        html(
          ' Females are officially barred from serving in the Iron Order, though history records at least two knighted women known as <strong>' +
            'Iron Maidens</strong>' +
            ". Those who do manage to enter the Church's military ranks do so only as squires, although their devotion, and the effects of it, often rival that of a full Iron Knight. ",
        );
      } else {
        text(" This NPC is a member of the Iron Order – the Catholic Church's elite military unit.  ");
      }
      html('<br><br><strong>EFFECTS</strong>');
      el('div', { class: 'padd10left' }, () => {
        html('<strong>-</strong> You receive a -80 Penalty when trying to increase ');
        show(t.girlnames, '_girlnames');
        text(' Corruption through lectures and sermons – if ');
        show(t.girlnames, '_girlnames');
        html(' Catholic Devotion is 50+.<br><strong>-</strong> You receive a -80 Penalty when trying to decrease ');
        show(t.girlnames, '_girlnames');
        html(
          ' WILLPOWER through lectures and sermons.<br><strong>-</strong> Faith Conversion modifier (-100).<br>' +
            '<strong>-</strong> Damaged taken from cultists and warlocks reduced by 50%.<br><strong>-</strong>' +
            ' Deals +25 damage against dengis, CTM zealots, prowlers and tar snakes.<br><strong>-</strong>' +
            ' Receives a +10 chance bonus to combat rolls if your Christian Devotion is 100+.<br><strong>' +
            '-</strong> Reduces <strong>Household Corruption (-1/day)</strong> down to ',
        );
        show(t.faccor, '_faccor');
        text(' (if not imprisoned). ');
        show(t.faccor, '_faccor');
        html(' is the current Depravity of The Catholic Church (x3).<br>');
        if (t.npc.sex === 1) {
          html(
            '<strong>-</strong>' +
              ' Affection (-3/day), Job Termination chance (+10) and Anger (+1/day) penalties if you <strong>' +
              "don't belong</strong> to the Christian Faith.<br>",
          );
        }
        html(' <strong>-</strong> Reduces Corruption with -2/day, down to ');
        show(t.faccor, '_faccor');
        text('. This effect becomes disabled if ');
        show(t.girlnames, '_girlnames');
        html(
          ' Corruption reaches 70+.<br><strong>-</strong>' +
            ' Affection reduced (-1/day) if your Christian Devotion is below 30',
        );
        if (t.npc.sex === 0) {
          text(" or if you don't belong to the Christian Faith.");
        }
        html('.<br><strong>-</strong> Affection reduced (-2/day) if your <strong>Household Corruption</strong> is ');
        show(t.faccor, '_faccor');
        text(' or greater. This effect becomes inactive if ');
        show(t.girlnames, '_girlnames');
        html(' Corruption reaches 60+.<br>');
      });
      html('<br><strong>HOW TO DECREASE</strong><br>');
      el('div', { class: 'padd10left' }, () => {
        html('<strong>-</strong> If ');
        show(t.girlnames, '_girlnames');
        text(' Devotion goes below 50, ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(
          ' Iron Knight trait value is decreased by one point per day.<br><strong>-</strong>' +
            ' Successfully converting ',
        );
        show(t.girlname, '_girlname');
        text(' to another religion will remove this trait after Conclude Day.  ');
      });
      html('<br><br><br>');
      el('center', {}, () => {
        html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
        el('div', { class: 'padd70right' }, () => {
          el('meter', { class: 'traitmeter left', value: String(t.npc.traitiron), min: '1', max: '100' });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 361) {
    if (s.days >= 200) {
      text(' ');
      t.fallenef = s.fallen;
      text(' ');
      t.fallenef -= s.days * 0.04;
      text(' ');
    }
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- KILLED NPCS -</h3></center><hr>' +
          ' These unfortunate NPCs have either fallen in battle or deceased due to starvation, injuries or age. ',
      );
      if (t.fallenef >= 1) {
        html(
          '<br><br>' +
            " Due to the sheer number of people who've perished under your care, all Servant+ NPCs are currently receiving a <strong>" +
            '+3 Job Termination modifier</strong>.  <br><br>' +
            ' You can negate this effect by increasing Game Days without suffering additional casualties.  ',
        );
      }
      html('<br><br>');
      print(s.graveyard.join('<br>'));
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 362) {
    text(' ');
    if (s.quest_catho10 === 3) {
      text("I can find Rhea in Westside Heights. She'll be available between 10 am and 6 pm.");
    }
    text(' ');
    if (s.quest_catho10 === 4) {
      text("I can find the Temple of the Waning Moon in Kasey's Park.");
    }
    text(' ');
    if (s.quest_catho10 === 5) {
      text('I should bring the bad news to Father Marinelli (Holy Virgin > Tasks > The Hunt). ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 363) {
    t.base2 = s.manipulate;
    t.base2 += s.masterint;
    t.base2 += s.mastercharm;
    t.base2 /= 3;
    t.base2 = Math.round(t.base2);
    if (t.base2 >= 130) {
      t.base2 = 130;
    }
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- APOSTOLIC COUNCIL (BASE CHANCE) -</h3></center><hr>' +
          ' There are many factors involved when calculating your chances at succeeding with a proposition.  <br>',
      );
      el('ul', {}, () => {
        el('li', {}, () => {
          html('<strong>(INT+CHARISMA+Manipulate)/3.</strong> (Current modifier: +');
          show(t.base2, '_base2');
          text(').');
        });
        el('li', {}, () => {
          html('<strong>Power Value.</strong> (Current modifier: ');
          if (t.pow >= 0) {
            text('+');
          }
          show(t.pow, '_pow');
          text(').');
        });
        el('li', {}, () => {
          html('<strong>Influence.</strong> (Current modifier: ');
          if (t.credy >= 0) {
            text('+');
          }
          show(t.credy, '_credy');
          text(').');
        });
        el('li', {}, () => {
          html('<strong>Hygiene and appearance.</strong> (Current modifier: ');
          if (t.dirtbase === undefined) {
            text('+0');
          } else {
            show(t.dirtbase, '_dirtbase');
          }
          text(').');
        });
        html(
          '<li><strong>Quest boosters.</strong></li><li><strong>Bribes and additional Influence spent.</strong>' +
            '</li>',
        );
      });
      html(
        ' The Base chance is <em>further</em>' +
          " modified by the proposition's difficulty level. The difficulty level varies based on current City and Faction Attributes and other aspects such as a faction's Power Value or its number of active soldiers.  <br>",
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 364) {
    text(' ');
    if (s.quest_catho11 >= 3 && s.quest_catho11 <= 5) {
      html(
        ' I have to find a way to sneak into the CTM cathedral in Crystal Hills. I should do it with just a handful of Followers – their stealth techniques (DEXTERITY) should also be superb. Sneaking in during storms or at night would also make our attempt easier to succeed with. <br>' +
          '<br><strong>Note!</strong>' +
          ' This is a timed quest. You only have a couple of days to proceed before it automatically fails! ',
      );
    }
    text(' ');
    if (s.quest_catho11 === 7) {
      html(
        ' I have saved Rhea from the CTM catacombs. I should take her to Father Marinelli at once (Holy Virgin &gt; Tasks).  <br>' +
          '<br> I can interact with her in Westside after talking to Father Marinelli. ',
      );
    }
    text(' ');
    if (s.quest_catho11 === 8 || s.quest_catho11 === 9) {
      text(' ');
      if (s.rheatype >= 3) {
        html('<div class="green">(COMPLETED)</div>');
      }
      html(
        ' I should visit Rhea at her dorms (Westside &gt; Rhea). <br><br>' +
          " Father Marinelli also asked me to return to The Holy Virgin after I've slept for a couple of days (Holy Virgin &gt; Tasks). <br>" +
          '<br>',
      );
    }
    text(' ');
    if (s.quest_catho11 === 10) {
      text(
        ' CTM proxies, known as "The Chariots" are on-route to Arvannis. The Iron Order has been sent to the village and will hopefully be able to repel them. I should also assemble a strike team and head out to Arvannis village.  ',
      );
      if (s.quest_sera >= 3 && s.catho_sera === undefined) {
        html(
          '<br><br>' +
            " [OPTIONAL] I can reinforce the defense of Arvannis using Fort Sera's troops (Marston Swamps &gt; Fort Sera &gt; Reinforce Arvannis).  ",
        );
      }
      text(' ');
      if (s.catho_sera >= 1) {
        html('<br><br><strong>Fort Sera</strong> is ready to join the fight. ');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_catho11 === 11) {
      text(' Sir Drake ordered me to take out the zealot flanking troops while The Iron Order knights ');
      if (s.catho_sera >= 1) {
        text('and my platoon from Fort Sera');
      }
      html(
        ' focus on holding back the attack against the gate of Arvannis.  <br><br><strong>Note!</strong>' +
          ' Victory in combat is <em>not required</em> to advance this quest. ',
      );
    }
    text(' ');
    if (s.quest_catho11 === 12) {
      text(
        ' I have done my part in swaying of the assault against Arvannis. I should report to Sir Drake immediately.  ',
      );
    }
    text(' ');
    if (s.quest_catho11 === 13) {
      text(
        " We were victorious! I should head back and report to Father Marinelli. I'll also escort Rhea back to her quarters in Westside.  ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 365) {
    t.pre = t.npc.charisma;
    t.pre += t.npc.per;
    t.pre += t.npc.devotion;
    t.pre /= 3;
    t.pre = Math.round(t.pre);
    t.dmg = 0;
    if (s.faction.ikaanos.control <= 39) {
      text(' ');
      t.dmg = 5;
      text(' ');
      if (s.faction.ikaanos.control <= 19) {
        t.dmg += 5;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 9) {
        t.dmg += 5;
      }
      text(' ');
      if (s.faction.ikaanos.control <= 0) {
        t.dmg += 20;
      }
      text(' ');
      if (t.npc.melee >= 50) {
        t.dmg -= 2;
      }
      text(' ');
      if (t.npc.melee >= 40 && t.npc.meleepower >= 1) {
        text(' ');
        t.dmg -= t.npc.meleepower;
        text(' ');
      }
      text(' ');
      if (t.npc.ranged >= 40 && t.npc.rangedpower >= 1) {
        text(' ');
        t.dmg -= t.npc.rangedpower;
        text(' ');
      }
      text(' ');
      if (t.npc.survival >= 60) {
        t.dmg -= 5;
      }
      text(' ');
      if (t.npc.wear === 'none') {
        t.dmg += 3;
      }
      text(' ');
      if (t.npc.armorwear === 'leather' || t.npc.armorwear === 'hleather' || t.npc.armorwear === 'padded') {
        t.dmg -= 3;
      }
      text(' ');
      if (t.npc.armorwear === 'combat' || t.npc.armorwear === 'duraplate' || t.npc.armorwear === 'weave') {
        t.dmg -= 5;
      }
      text(' ');
      if (
        t.npc.armorwear === 'wega' ||
        t.npc.armorwear === 'hulc' ||
        t.npc.armorwear === 'stealth' ||
        t.npc.armorwear === 'aet'
      ) {
        t.dmg -= 15;
      }
      text(' ');
      if (s.guardpool >= 100) {
        t.dmg -= 5;
      }
      text(' ');
      if (s.guardpool >= 200) {
        t.dmg -= 5;
      }
      text(' ');
      if (s.diff >= 3) {
        t.dmg += 8;
      }
      text(' ');
      if (s.diff <= 2) {
        t.dmg = -15;
      }
      text(' ');
      if (s.diff <= 1) {
        t.dmg = 0;
      }
      text(' ');
      if (t.dmg <= 0) {
        t.dmg = 0;
      }
      text('  ');
      if (s.faction.moon.power >= 800 && (t.npc.traitrel === 5 || t.npc.traitrel === 6)) {
        t.dmg += 10;
      }
      text(' ');
      if (s.faction.moon.power >= 1000 && (t.npc.traitrel === 5 || t.npc.traitrel === 6)) {
        t.dmg += 10;
      }
      text(' ');
    }
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- PREACHER -</h3></center><hr>');
      t.faccor = s.faction.christian.depravity;
      t.faccor *= 3;
      el('div', { class: 'row' }, () => {
        el('div', { class: 'questright padd70left future tex18px' }, () => {
          html(
            '<strong>Daily income:</strong> None.<br><strong>Hours:</strong> 8 a.m. to 4 p.m.<br><strong>' +
              'Requirements:</strong> ',
          );
          if (t.npc.devotion <= 59) {
            html('<div class="red">Devotion 60+</div>');
          } else {
            html('<div class="green">Devotion 60+</div>');
          }
        });
        html(
          '<div class="questleft future tex18px"> <strong>Age:</strong> 15+<br> <strong>Status:</strong>' +
            ' Any<br> <strong>Risks:</strong> Medium </div>',
        );
      });
      html('<br> As a preacher, ');
      show(t.girlname, '_girlname');
      text(' will travel through Ikaanos, sharing ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' faith in squares, marketplaces and with passing travelers. <br><br>');
      el('strong', {}, () => {
        show(t.girlnames, '_girlnames');
        text(' Preaching skill:');
      });
      text(' ');
      hovertip('(Charisma + Performance + Devotion)/3', () => {
        show(t.pre, '_pre');
        text('.');
      });
      text(' ');
      if (t.npc.traitadvoc >= 1) {
        html('<br><strong>Advocate Trait bonus:</strong><div class="green">+10.</div>');
      }
      html('<br><br>');
      if (t.npc.traitrel === 5) {
        html(' <strong>AVAILABLE ACTIONS</strong><br><strong>-</strong> ');
        el('strong', {}, () => {
          text('Affect Household Corruption (target: ');
          show(t.faccor, '_faccor');
          text('):');
        });
        el('style', {}, () => {
          text(' \t\t.green a.link-internal {color: green;} \t');
        });
        if (s.reducecor === 1) {
          el('div', { class: 'green' }, () => {
            action('ON.', () => {
              text(' ');
              s.reducecor = 0;
              text(' ');
              s.tutorial = 365;
              text(' ');
              popup('QuestTexts');
              text(' ');
            });
          });
        } else {
          text(' ');
          action('OFF.', () => {
            text(' ');
            s.reducecor = 1;
            text(' ');
            s.tutorial = 365;
            text(' ');
            popup('QuestTexts');
            text(' ');
          });
          text(' ');
        }
        html('<br><br>');
      }
      html('  <strong>EFFECTS</strong><br> • A successful Preaching roll increases ');
      show(t.girlnames, '_girlnames');
      html(
        " religion's Influence by 0.001%. <br>" +
          ' •  A 10% daily chance to increase Performance skill (cap: 80).<br>' +
          ' • A 2% daily chance to increase the Extrovert Trait and decrease the Shy Trait.<br>' +
          ' • A 1% daily chance to increase CHARISMA (cap: 80).<br><br><strong>' +
          'PRAEDICATOR MUNDUS EFFECTS</strong><br>' +
          ' The custom of Praedicator Mundus dates back to the 24th century and involves sending out city preachers wearing very little clothes, or no clothes at all. The idea is that the disrobed state of the missionary displays his or her pureness toward the divine, suggesting that the veil of society is nothing but an illusion.  <br>' +
          '<br>' +
          ' This custom can apply additional effects to your preacher, based on City Corruption. Note that you need to remove both armor and clothes for these effects to apply. <br>' +
          '<br> • Increased Humiliation and decreased Happiness if Corruption is below 60.<br>' +
          ' • Shamefast NPCs gain additional Humiliation and Happiness modifiers.<br>' +
          ' • Exhibitionists may gain Arousal and Happiness. <br><br><strong>' +
          'Current City approval of Praedicator Mundus:</strong> ',
      );
      if (s.faction.ikaanos.corruption <= 19) {
        html('<div class="red">Denounced (-20)!</div>');
      } else if (s.faction.ikaanos.corruption <= 39) {
        html('<div class="red">Not approved (-10)!</div>');
      } else if (s.faction.ikaanos.corruption <= 69) {
        text('Neutral (+0). ');
      } else {
        html('<div class="green">Celebrated (+15)!</div>');
      }
      html('<br><br><strong>RISKS</strong><br> Just like hunters and scavengers, ');
      show(t.girlname, '_girlname');
      text(' risks being injured based on City Control and what type of religion ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(' is trying to spread. <br><br> Right now, ');
      show(t.npc.girlnames, '_npc.girlnames');
      text(' injury risks are  ');
      if (t.dmg <= 5) {
        html('<div class="green">very low.</div>');
      } else if (t.dmg <= 14) {
        html('<strong>relatively low.</strong> ');
      } else if (t.dmg <= 24) {
        html('<div class="red">high!</div>');
      } else {
        html('<div class="red">extremely high!</div>');
      }
      html('<br><strong>Potential Health loss (max):</strong> ');
      if (t.dmg >= 1) {
        text('-');
      }
      show(t.dmg, '_dmg');
      text('. ');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 366) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- SINBEARER -</h3></center><hr>' +
          ' Rhea believes her body needs to be regularly punished through the act of flagellation. She receives a +30 chance modifier for all whipping rolls. All other bondage-related rolls receive a -40 chance penalty, however. <br>' +
          "<br><strong>Accumulative sin effect:</strong> This trait's value (",
      );
      show(t.npc.traitrhea, '_npc.traitrhea');
      html(
        ') increases by +1 point per day and is automatically added to all <strong>' +
          'bondage persuasion rolls</strong>' +
          '. It is decreased by 5 points for each lash during a training room session.  <br><br><strong>' +
          'ADDITIONAL MODIFIERS:</strong><br><strong>-</strong> <strong>Corruption 50+:</strong> +1/day.<br>' +
          '<strong>-</strong> <strong>Pool/house party participant:</strong> +1/party.<br><strong>-</strong>' +
          ' <strong>Orgasms during normal sex:</strong> +1/orgasm.<br><br><br>',
      );
      el('center', {}, () => {
        html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
        el('div', { class: 'padd70right' }, () => {
          el('meter', { class: 'traitmeter left', value: String(t.npc.traitrhea), min: '0', max: '100' });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 367) {
    text(' ');
    if (s.quest_aes2 <= 2) {
      html(
        "Arvid instructed me to sail for Hamah Bay and meet up with a group of timberwrights at The Hunter's Oasis.  <br>" +
          '<br>',
      );
      if (s.quest_aes2 === 1) {
        text('I should wait a day or two for the barge to arrive safely at Hamah Bay.');
      } else {
        text("The timberwrights' barge should be in Hamah Bay by now. They're ready to start the expedition between ");
        if (s.clock === 2) {
          text('10 am and 3 pm');
        } else {
          text('10:00 and 15:00');
        }
        text('.');
      }
      text(' ');
    }
    text(' ');
    if (s.quest_aes2 === 3) {
      text(
        "The timberwrights have started their work at Bela's Marsh. I should head back and report to Arvid Beckjord (Odensborg >" +
          ' Tasks > The Outpost). ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 368) {
    text(' ');
    if (s.quest_aes3 === 1) {
      html(
        'Hersir Eklund wants me to track down his niece and bring her to justice. <br><br>' +
          " I could start by asking around at Sloppy Moe's Bar in Marston Avenue. ",
      );
    }
    text(' ');
    if (s.quest_aes3 === 2) {
      text(
        'A local told me an Aesir girl is currently occupying a deserted building in Marston Avenue, together with her crew.',
      );
    }
    text(' ');
    if (s.quest_aes3 === 3) {
      text("I should bring back the Hersir's niece to Odensborg.");
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 369) {
    text(' ');
    if (s.quest_aes4 === 1 && s.quest_aes4quest === undefined && s.quest_aes4loc !== undefined) {
      text(" I've been tasked with hunting down a target in ");
      show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
      html(' (head to location &gt; Investigate area &gt; track monster). <br><br> The target will disappear in ');
      show(s.quest_aes4timer, '$quest_aes4timer');
      text(' day');
      if (s.quest_aes4timer >= 2) {
        text('s');
      }
      html('! <br><br><strong>Reward:</strong> $');
      print(setup.formatNumber(s.quest_aes4reward));
      text(' ');
    } else if (s.quest_aes4 === 2) {
      text(' The hunt is complete. I should report back to Odensborg and claim my reward. ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 370) {
    el('div', { id: 'wrapper2' }, () => {
      t.cname = 'COMPANY';
      if (t.npc.traitcompany === 'The Walkers') {
        t.cname = 'FAMILY';
      }
      el('center', {}, () => {
        el('h3', {}, () => {
          text('- ');
          show(t.cname, '_cname');
          text(': ');
          show(t.npc.aback5, '_npc.aback5');
          text(' -');
        });
      });
      html('<hr>');
      if (t.cname === 'FAMILY') {
        text(
          ' This NPC belongs to a closely-knit family where loyalty and mutual protection were valued above everything else. Growing up, ',
        );
        if (t.npc.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' learned to fight alongside ');
        if (t.npc.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' siblings and kin, working like one synchronized unit. ');
      } else {
        text(' This NPC belonged to group of mercenaries (');
        show(t.npc.aback5, '_npc.aback5');
        text(') who forged an unbreaking bond together.  ');
      }
      html('<br><br>');
      if (t.npc.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      html(' receives the following effects <em>if</em> fighting alongside another member of ');
      show(t.npc.aback5, '_npc.aback5');
      html(': <br><br> • +20 chance modifier. ');
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 371) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- ARTISAN -</h3></center><hr>');
      show(t.girlname, '_girlname');
      text(' has a natural knack for crafting and working with ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(
        ' hands, understanding how materials come together and how small details affect the final result. Whether shaping, repairing or assembling things in your workshops or on your crafting bench, ',
      );
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(
        ' instinctively grasps the rhythm of <em>skilled labor</em>' +
          ', often producing results that feel more refined than the work of others. <br><br><strong>' +
          'EFFECTS:</strong><br>  • <strong>Manual crafting:</strong>' +
          ' Increases crafting progress by +5 if assigned as Follower.<br> • <strong>' +
          'Assigned as Janitor:</strong> -2 Disrepair/day (Affection Uninterested+).<br>' +
          ' • Starts with +10 Discipline.<br><br><br><strong>Scrap Merchandise:</strong>' +
          ' Artisans with Affection Neutral+ also provide a % chance bonus to extract Gold and Durasteel from scrapping Merchandise (gold cap: 35%, durasteel cap: 15%). They need to be in your household (not busy or at work), un-bound (training room/jail) and have Health 1+ for this effect to be active. <br>' +
          '<br>',
      );
      el('center', {}, () => {
        html('<div class="tex16px future"><strong>CURRENT TRAIT VALUE</strong></div>');
        el('div', { class: 'padd70right' }, () => {
          el('meter', { class: 'traitmeter left', value: String(t.npc.traitartisan), min: '0', max: '100' });
        });
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 372) {
    html(
      '<div id="wrapper2"> <center><h3>- THE RITE OF VIRILE SUSTENANCE -</h3></center> <hr>' +
        ' The Rite of Virile Sustenance is a century-old tradition dating back to the Corruption Wave on Earth in the 2120s when sex had become trivialized and eventually lost its millennia-old taboo. This was during an unprecedented age of peace and prosperity, when humans had become hardened by a growing decadence; sex was almost as trivial as late-night dinners – teachers fornicated with their students, bosses with their employees and even incestuous relationships were not frowned upon. <br>' +
        '<br>' +
        ' The Corruption Wave come to an end with the Great Turmoil in 2150 and the subsequent growth of the new wave religions. The Rite of Virile Sustenance remained widespread, however, and was often practiced within partnerships. <br>' +
        '<br>' +
        ' In practical terms, the Rite of Virile Sustenance involved a day-long (sometimes week-long) regimen that put the female practitioner on a strict cum-diet. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 373) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- INBRED -</h3></center><hr>' +
          ' Due to generations of close-relative breeding within the family line, this NPC suffers from severe inbred defects. <br>' +
          '<br><strong>EFFECTS</strong><br>',
      );
      if (t.npc.traitin === 25) {
        html(' <strong>Hideous:</strong> Starts with a very low BEAUTY and CHARISMA score. ');
      }
      text(' ');
      if (t.npc.traitin === 50) {
        html(' <strong>Aggressive:</strong> Starts with the Bloodthirsty Trait and a very low Kindness score. ');
      }
      text(' ');
      if (t.npc.traitin === 75) {
        html(
          ' <strong>Mentally challenged:</strong>' +
            ' Starts with the Mentally challenged Trait and penalties to INTELLIGENCE, Academics and Science. ',
        );
      }
      text(' ');
      if (t.npc.traitin === 100) {
        html(
          ' <strong>Dengi taint:</strong>' +
            " Even if crossbreeding with the dengi tribe hasn't technically occurred, this NPC starts with abnormal body modifiers (STRENGTH, STAMINA and Body type).  ",
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 374) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- FLOOR CRAWLER OVERVIEW -</h3></center><hr> These girls are currently using ');
      show(t.npc.girlname, '_npc.girlname');
      html(': <br><br>');
      print(t.femusingher.join('<br>'));
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 375) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- FLOOR CRAWLER OVERVIEW -</h3></center><hr> These men are currently using ');
      show(t.npc.girlname, '_npc.girlname');
      html(': <br><br>');
      print(t.menusingher.join('<br>'));
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 376) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- TRIOS DEVIANTUS MAXIMA -</h3></center><hr>');
      t.facc = s.faction.ikaanos.corruption;
      html(
        ' Trios Deviantus Maxima is an old custom originating from The Great Corruption Wave that gained some prominence in the immediate post-Severance Ikaanos.  <br>' +
          '<br>' +
          " It involves a sacred session between a submissive girl and her Master, where the girl is getting penetrated in all three holes at once, usually by butt plugs, dildo belts or other wearables. The custom puts the girl's mouth, called Os Sacrum, as a sacred vessel, or receiver, for the Master to penetrate until he ejaculates, which also concludes the session. <br>" +
          "<br> In today's Ikaanos, the custom is ",
      );
      if (t.facc >= 90) {
        html('<div class="green">celebrated! </div>');
      } else if (t.facc >= 70) {
        html('<div class="green">commonly used.</div>');
      } else if (t.facc >= 30) {
        text('used to some degree.');
      } else if (t.facc >= 10) {
        html('<div class="red">denounced! </div>');
      } else {
        text('banned!');
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 377) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- ADDICTION -</h3></center><hr>' +
          ' This NPC suffers from an addiction that demands regular satisfaction either through actions or by providing ',
      );
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' with enough salary. If left unchecked, the withdrawal will begin to affect ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' physical and mental condition, resulting in negative penalties to attributes until the craving is fulfilled. <br>' +
          '<br><strong>DETAILS</strong><br>',
      );
      if (t.npc.traitaddict === 1) {
        html(
          ' <strong>Addiction:</strong> Denaar.<br><strong>Required salary to halt withdrawal effects:</strong>' +
            ' $25/day.<br><strong>Actions that halt withdrawal effects:</strong>' +
            ' Throwing party with "Drugs" included will satisfy ',
        );
        show(t.girlnames, '_girlnames');
        html(
          ' addiction for one day.<br><strong>Withdrawal effects:</strong>' +
            ' STRENGTH (up to -1/day, minimum: 49), INTELLIGENCE (up to -1/day, minimum: 59), STAMINA (up to -1/day, minimum: 49), WILLPOWER (up to -1/day, minimum: 29), Happiness (up to -10), STAMINA POINTS (-12/day), Combat chance penalty (-35).  <br>' +
            '<br>',
        );
        show(t.girlname, '_girlname');
        text(
          ' suffers from an addiction to Denaar, a potent indigenous resin prized for the intense waves of euphoria and calm it induces. Long-term use will leave ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(
          ' heavily dependent on its effects, and extended periods without it can lead to irritability, exhaustion, trembling and reduced mental focus. ',
        );
        t.cashad = 25;
        text(' ');
      }
      text(' ');
      if (t.npc.traitaddict === 2) {
        html(
          ' <strong>Addiction:</strong> Amphetamine.<br><strong>' +
            'Required salary to halt withdrawal effects:</strong> $25/day.<br><strong>' +
            'Actions that halt withdrawal effects:</strong> Throwing party with "Drugs" included will satisfy ',
        );
        show(t.girlnames, '_girlnames');
        html(
          ' addiction for one day.<br><strong>Withdrawal effects:</strong>' +
            ' STRENGTH (up to -1/day, minimum: 49), INTELLIGENCE (up to -1/day, minimum: 69), STAMINA (up to -1/day, minimum: 39), WILLPOWER (up to -1/day, minimum: 29), Happiness (up to -8), STAMINA POINTS (-8/day), Combat chance penalty (-35).  <br>' +
            '<br>',
        );
        show(t.girlname, '_girlname');
        text(
          ' suffers from an addiction to amphetamines; powerful stimulants sought after for the intense rush of energy, focus and euphoria they provide. Prolonged use will leave ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(
          ' heavily dependent on their effects and extended periods without them can result in irritability, exhaustion, trembling paranoia and a severe decline in mental focus. ',
        );
        t.cashad = 25;
        text(' ');
      }
      text(' ');
      if (t.npc.traitaddict === 3) {
        html(
          ' <strong>Addiction:</strong> Cocaine.<br><strong>' +
            'Required salary to halt withdrawal effects:</strong> $35/day.<br><strong>' +
            'Actions that halt withdrawal effects:</strong> Throwing party with "Drugs" included will satisfy ',
        );
        show(t.girlnames, '_girlnames');
        html(
          ' addiction for one day.<br><strong>Withdrawal effects:</strong>' +
            ' INTELLIGENCE (up to -1/day, minimum: 69), STAMINA (up to -1/day, minimum: 79) Happiness (up to -8), STAMINA POINTS (-7/day), Combat chance penalty (-35).  <br>' +
            '<br>',
        );
        show(t.girlname, '_girlname');
        text(
          ' suffers from an addiction to cocaine, a highly addictive stimulant valued for the intense bursts of confidence, energy and euphoria it provides. Long-term use will leave ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(
          ' deeply dependent on its effects and prolonged periods without it can lead to agitation, exhaustion, shaking mood swings and a sharp decline in concentration and emotional stability. ',
        );
        t.cashad = 35;
        text(' ');
      }
      text(' ');
      if (t.npc.traitaddict === 4) {
        html(
          ' <strong>Addiction:</strong> Tobacco.<br><strong>' +
            'Required salary to halt withdrawal effects:</strong> $5/day.<br><strong>' +
            'Actions that halt withdrawal effects:</strong>' +
            ' Throwing party with "Cigarettes" included will satisfy ',
        );
        show(t.girlnames, '_girlnames');
        html(
          ' addiction for one day.<br><strong>Withdrawal effects:</strong>' +
            ' STAMINA (up to -1/day, minimum: 79), Happiness (up to -5), STAMINA POINTS (-4/day).  <br><br>',
        );
        show(t.girlname, '_girlname');
        text(
          ' suffers from an addiction to tobacco, constantly craving the calming rush and brief sense of relief nicotine provides. Years of habitual smoking, chewing or taking Scandi snus have left ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(
          ' deeply dependent on it, and extended periods without tobacco can lead to irritability, restlessness, headaches anxiety and difficulty focusing. ',
        );
        t.cashad = 5;
        text(' ');
      }
      text(' ');
      if (t.npc.traitaddict === 5) {
        html(
          ' <strong>Addiction:</strong> Raxin speed (Raxophedrine).<br><strong>' +
            'Required salary to halt withdrawal effects:</strong> $50/day.<br><strong>' +
            'Actions that halt withdrawal effects:</strong> Throwing party with "Drugs" included will satisfy ',
        );
        show(t.girlnames, '_girlnames');
        html(
          ' addiction for one day.<br><strong>Withdrawal effects:</strong>' +
            ' STAMINA (up to -2/day, minimum: 39), WILLPOWER (up to -1/day, minimum: 29), Happiness (up to -15), STAMINA POINTS (-12/day), Combat chance penalty (-35).  <br>' +
            '<br>',
        );
        show(t.girlname, '_girlname');
        html(
          ' suffers from an addiction to Raxin Speed, a powerful synthetic stimulant engineered during the 22nd century for military labor units and long-haul space colony crews. The drug, administered orally, floods the nervous system with artificial adrenaline and hyper-focus, allowing users to function for days with little rest while also dulling pain, fear and hesitation. <br>' +
            '<br>Prolonged abuse has left ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(
          ' dangerously dependent on its effects, and extended periods without it can trigger violent exhaustion, trembling, paranoia, emotional instability and crippling crashes that leave both body and mind barely functional. ',
        );
        t.cashad = 50;
        text(' ');
      }
      text(' ');
      if (t.npc.traitaddict === 6) {
        html(
          ' <strong>Addiction:</strong> Alcohol.<br><strong>' +
            'Required salary to halt withdrawal effects:</strong> $10/day.<br><strong>' +
            'Actions that halt withdrawal effects:</strong> Throwing party with "Booze" included will satisfy ',
        );
        show(t.girlnames, '_girlnames');
        html(
          ' addiction for one day.<br><strong>Withdrawal effects:</strong>' +
            ' STAMINA (up to -1/day, minimum: 69) Happiness (up to -7), STAMINA POINTS (-7/day), Combat chance penalty (-35).  <br>' +
            '<br>',
        );
        show(t.girlname, '_girlname');
        text(
          ' suffers from an addiction to alcohol, relying on its numbing warmth and intoxicating calm to function normally. Years of heavy drinking have left ',
        );
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(
          ' physically and mentally dependent, and extended periods without alcohol can trigger irritability, nausea, anxiety and severe difficulty concentrating. ',
        );
        t.cashad = 10;
        text(' ');
      }
      text(' ');
      if (t.npc.traitaddict === 66) {
        html(
          ' <strong>Addiction:</strong> Semen (JoyCum implant).<br><strong>' +
            'Actions that halt withdrawal effects:</strong> Cumming in throat/mouth + Swallow action.<br><strong>' +
            'Withdrawal effects:</strong>' +
            ' INTELLIGENCE (-1/day, 20% chance, minimum: 59), WILLPOWER (+1/day, 25% chance, minimum: 19) STAMINA (-1/day, 30% chance, minimum: 39) Happiness (up to -10/day), STAMINA POINTS (-6/day).  <br>' +
            '<br>',
        );
        show(t.girlname, '_girlname');
        text(
          " suffers from a rare semen addiction. She's heavily dependent on gobbling down your spunk on a daily basis to keep herself away from withdrawal effects, which include depression, trembling and reduced cognitive abilities. ",
        );
      }
      html('<br><br><strong>CRAVING EFFECTS</strong><br>');
      if (t.npc.traitaddict !== 66) {
        text(" If this NPC's WILLPOWER is 10+ and if Respect is below 20, ");
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' will attempt to steal funds from your household to satisfy ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' craving. The attempt is based on INTELLIGENCE (minus Guardpool) and will, if successful, withdraw $');
        show(t.cashad, '_cashad');
        text(' from your coffers. An unconscious, jailed or bound NPC cannot initiate theft attempts. ');
      } else {
        text(' The persuasion bonus for ');
        show(t.npc.girlname, '_npc.girlname');
        html(
          " to engage in oral sex is greatly increased (+60). If she's suffering from withdrawal effects the bonus is further increased (60 + Current Addiction Strength).  <br>" +
            '<br>' +
            ' A semen-addicted girl will always accept morning blowjobs to get her fix, as long as her Anger is below 25.  <br>' +
            '<br> She will also never cancel an oral session if her addiction is active. ',
        );
      }
      html('<br><br><strong>Current Addiction Strength:</strong> ');
      show(t.npc.traitaddictstr, '_npc.traitaddictstr');
      html('.<br><strong>Withdrawal effects:</strong> ');
      if (t.npc.traitaddictgood >= 1) {
        html('<div class="green">None.</div><br>Addiction is currently satisfied (+2 Happiness per day). ');
        if (t.npc.traitaddict === 5) {
          html(
            '<br>Emotional breakdown risk (10% chance/day) which might decrease <strong>WILLPOWER (-1)</strong>' +
              ' cap: 15.',
          );
        }
        text(' ');
      } else {
        html('<div class="red">Yes.</div>');
      }
      html(
        '<br><br><strong>NOTE!</strong> A satisfied addiction may increase <strong>' +
          'Current Addiction Strength.</strong>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 378) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- PAINBOUND -</h3></center><hr>');
      show(s.girlname, '$girlname');
      html(
        " truly enjoys pain, at least to a moderate degree, and won't be negatively affected when hurt or exposed to various acts that increases that attribute. This trait also affects how she views sex.  <br>" +
          '<br><strong>EFFECTS</strong><br> • ',
      );
      show(s.girlname, '$girlname');
      html(
        ' has a greatly decreased chance (-90%) of initiating an orgasm unless her Pain is 6 or greater.<br>' +
          ' • +20 chance modifier when applying Large+ butt plugs and bondage devices.<br>' +
          ' • Arousal Chance Bonus for normal and training room sessions if Pain is 4+. The Chance bonus is <em>' +
          'current</em> Pain x4.<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(
          " I dunno why. I just can't be completely satisfied unless I feel that wonderful, tingling sensation running through my ",
        );
        if (s.body <= 2) {
          text('petite');
        }
        text(' body. ');
      });
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 379) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        "<center><h3>- SIREN'S TOUCH -</h3></center><hr>" +
          ' A master Copulator has summoned over one hundred legendary orgasms together with this girl. Her mind and body have connected to what fringe cults call <strong>' +
          'Veluthrion</strong>' +
          ' or "The Volucrine Dimensions", tapping into planes of ecstasy that are said to exist beyond mortal sensation itself.  ',
      );
      if (s.quest_smr >= 58) {
        html(
          '<br><br><div class="green">Quest related information unlocked!</div>' +
            ' I have strong evidence that Mordecai Adler conducted extensive studies into these so-called "planes of ecstasy" aboard the USS Seneca – and that the pursuit of Veluthrion itself may have been the true purpose behind the creation of his harem. ',
        );
      }
      html('<br><br><strong>EFFECTS</strong><br> • ');
      show(s.girlname, '$girlname');
      html(
        ' has become sexually spoiled and can only initiate Powerful+ orgasms (Arousal 18+).  <br>' +
          ' • An orgasm has a 20% chance to decrease Taint (-1 point/orgasm).<br> • <strong>' +
          'Sexual synergy effect:</strong> increased restoration of sexual wear (+50%).<br>' +
          ' • Increased Corruption cap (130).<br><br>',
      );
      if (t.npc.aca >= 75 && t.npc.occult >= 15 && t.npc.traitrel !== 55) {
        html('<div class="green">Investigation prerequisites unlocked (Occult 15+, Academics 75+)!</div><br>');
        show(s.girlname, '$girlname');
        html(
          " feels drawn toward studying the mysteries of Veluthrion. There's a 2% daily chance she'll convert to the teachings of The Rod of Adem if <strong>" +
            'all</strong> of these factors are true: <br><br>  • Her <em>current</em> Devotion is below 60.<br>' +
            ' • Her Corruption is 40+.<br> • She is Unemployed.<br>' +
            ' • She is not jailed or busy in the Training Room. ',
        );
      }
      text(' ');
      if (t.npc.occult <= 14 || t.npc.aca <= 74) {
        html('<div class="red">Investigation prerequisites not met (Occult 15+, Academics 75+)!</div><br> While ');
        show(s.girlname, '$girlname');
        text(
          ' is fascinated about what she has experienced, the girl lacks the necessary skills to seriously delve into the mysteries of Veluthrion. ',
        );
      }
      text(' ');
      if (t.npc.traitrel === 55) {
        text(' ');
        show(s.girlname, '$girlname');
        html(
          ' has studied the mysteries of Veluthrion and is now an avid follower of The Rod of Adem. <br><br>' +
            '<strong>EFFECTS</strong><br> • Daily Corruption (+1) increase (cap: 100).<br>' +
            ' • Daily WILLPOWER (+1) increase (cap: 20).<br>' +
            ' • A 25% daily chance of increasing STAMINA (+1, cap: 110).<br>' +
            ' • Increased Health regeneration (+5/day).<br>' +
            ' • A 75% daily risk of obtaining Taint (+1, cap: 100).<br>',
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 380) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- ANAL FIXATION -</h3></center><hr>' +
          ' Due to personal preferences or a special experience earlier in her life, this NPC prefers anal sex above anything else. <br>' +
          '<br><strong>EFFECTS</strong><br> • +30 Chance bonus when attempting to persuade ',
      );
      show(s.girlname, '$girlname');
      html(' into having anal sex. <br> • +30 Chance bonus when engaging in anal sex with ');
      show(s.girlname, '$girlname');
      html('. <br> • +30 Chance bonus when attempting to equip ');
      show(s.girlname, '$girlname');
      html(
        ' butt plugs. <br> • Additional Happiness and Affection gains when wearing butt plugs. <br>' +
          ' • Decreased Orgasm threshold for anal sex.<br>' +
          ' • Anal orgasms increase Happiness and Affection (cap: Loving).<br>' +
          ' • Large and Embryl butt plugs increase Happiness (+1) and Arousal (+1). • The Goliath increases Happiness (+1) and Arousal (+2) if Anal Proficiency is 80+. • -30 Chance penalty when attempting to persuade ',
      );
      show(s.girlname, '$girlname');
      html(
        ' into having vaginal or oral sex. <br>' + ' • -30 Chance penalty when engaging in vaginal or oral sex. <br>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 381) {
    html(
      '<div id="wrapper2"> <center><h2>- FORTIFIED ENEMY -</h2></center> <hr>' +
        ' This enemy group is entrenched behind heavy fortifications, making direct assaults extremely difficult. <br>' +
        '<br> Target a Fortification by clicking on its wall sprite or using combat hotkey 6. <br><br>' +
        ' <strong>EFFECTS</strong><br>' +
        " • [YOU/FOLLOWERS] suffer a -70 penalty to all ranged attacks against non-fortification targets until the Fortification's Condition falls below 1.<br>" +
        " • [YOU/FOLLOWERS] suffer a -200 penalty to all melee attacks against non-fortification targets until the Fortification's Condition falls below 1.<br>" +
        ' • Melee weapon damage dealt to the Fortification is reduced by 80%. Sledgehammers, great axes, sacred mallets and the Sword of Azuk are exempt from this penalty.<br>' +
        ' • Cyber Cannons, Grenade Launchers and the Bofors Gun deal x2.5 damage against the Fortification.<br>' +
        ' • Damage inflicted on the Fortification remains intact, even if you chose to withdraw. Fortification Condition regenerates after hitting Conclude Day.<br>' +
        ' </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 382) {
    html(
      '<div id="wrapper2"> <center><h2>- JAIL CELL -</h2></center> <hr>' +
        ' NPCs occupying a jail cell suffer various penalties and hardships, as they are entirely at the mercy of their captor. <br>' +
        '<br> <strong>EFFECTS</strong><br>' +
        ' • A 70% base chance of decreasing WILLPOWER with 1-3 points per day (min: 9).<br> • <strong>' +
        'Materialistic NPCs:</strong> Base chance +15%.<br> • <strong>Jaded NPCs:</strong>' +
        ' Base chance -15%.<br> • <strong>Paragons:</strong> Base chance -15%.<br> • <strong>' +
        'Fame 50+:</strong> Base chance -5%.<br> • <strong>Fame 250+:</strong> Base chance -15%.<br>' +
        ' • <strong>Red Tide worshipper (Devotion 60+):</strong> Base chance -20%.<br> • <strong>' +
        'Wearing a Dildo belt:</strong> Base chance +10%.<br> • <strong>Naked:</strong> Base chance +10%.<br>' +
        ' </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 383) {
    html(
      '<div id="wrapper2"> <center><h2>- STAGE PRODIGY -</h2></center> <hr>' +
        ' This NPC is a natural-born star and possesses exceptional talent for singing, performance and captivating an audience. <br>' +
        '<br> <strong>EFFECTS</strong><br>' +
        ' • The Performance and Singing skills cap at 130 (instead of 90/80) from assignments, jobs and while being under the tutorship of Managers or Entertainment-focused Educators.<br>' +
        ' • A combination of the Starlet and Stage Prodigy traits, together with Performance and Singing skills of 100 or higher, provides you with +200 Influence per day if City Prosperity is 25+.<br>' +
        ' </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 384) {
    html(
      '<div id="wrapper2"> <center><h3>- DX -</h3></center> <hr>' +
        ' DX (short for Denaar-X) enhances your STRENGTH, DEXTERITY, STAMINA, CHARISMA, Stamina Points, Manipulate, Melee and Stealth skill. <br>' +
        '<br> Each shot boosts all these attributes and skills with +20 (up to their maximum caps).  <br><br>' +
        ' However, "taking the X-train" means you\'re hooked. All affected skills will decrease with two points per day until they reach 25 or until your Withdrawal days are 0.  <br>' +
        '<br>' +
        " Getting off the train means you'll have to go through several months of training before becoming yourself again.  </div>",
    );
    s.tutorial = 0;
  }
  text('  ');
  if (s.tutorial === 385) {
    el('div', { id: 'wrapper2' }, () => {
      el('center', {}, () => {
        el('h3', {}, () => {
          text('- ');
          if (t.drugs === 1) {
            text('WINE');
          } else if (t.drugs === 2) {
            text('ELIXIR OF SERENITY');
          }
          text(' -');
        });
      });
      html('<hr>');
      if (t.drugs === 1) {
        text(
          ' Wine is a cherished drink in Ikaanos and has been a staple of local culture for generations, served at everything from humble family gatherings to lavish noble feasts. ',
        );
        t.drunkef = true;
        text(' ');
      }
      text('  ');
      if (t.drugs === 2) {
        text(' ');
        delete t.drunkef;
        html(
          ' A powerful, sedative applicant based on the indigenous Suria plant <em>(Suria lenitiva)</em>' +
            '. Unlike conventional sedatives, it promotes deep tranquility without dependency, withdrawal symptoms or cognitive impairment. <br>' +
            '<br><strong>EFFECTS</strong><br> • Restores <strong>Stamina points (+25)</strong>.<br> • <strong>' +
            'Serenety effect:</strong>' +
            ' -5 combat damage. The Serenity effect is temporary and will be removed after hitting Conclude Day.<br>',
        );
      }
      text(' ');
      if (t.drunkef === true) {
        html(
          '<br><br><strong>EFFECTS</strong><br> • <strong>Drunken state 4-7:</strong>' +
            ' -15 combat chance penalty.<br>  • <strong>Drunken state 4-7:</strong>' +
            ' +5-12 combat damage (random).<br> • <strong>Drunken state 8+:</strong>' +
            ' -30 combat chance penalty.<br> • <strong>Drunken state 6+:</strong>' +
            ' -15 sexual persuasion chance penalty if target NPC is either Pure or has Corruption below 15.<br>',
        );
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 386) {
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- TENDSTIM ALLERGY -</h3></center><hr>' +
          " This NPC carries the TLR4-CRX32 genetic variant, a rare mutation affecting the body's response to medical nanotechnology. <br>" +
          '<br>' +
          ' While most individuals tolerate TendStim nanites without issue, those with the TLR4-CRX32 variant (roughly 5% of the population) experience an aggressive immune reaction whenever nanites enter the bloodstream. Symptoms only include mild fever but the response inhibits the person to take advantage of one of the most common forms of modern medical treatment, forcing them to rely on conventional medicine and slower natural recovery. <br>' +
          '<br><strong>EFFECTS</strong><br> • Cannot be healed by tendstims or combat injectors. <br>' +
          " • Electrically charged nanites (found in Doctor's kits) override the TLR4-CRX32 response, allowing ",
      );
      show(t.girlname, '_girlname');
      html(
        ' to benefit from nanite-assisted <em>critical treatment</em>' +
          ', although this process is less efficient and significantly more expensive than standard TendStims. <br>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 387) {
    if (t.npc.traitman >= 30) {
      text('  ');
      t.manchance = t.npc.traitman / 10;
      text('   ');
      if (t.npc.traitman >= 100) {
        t.manchance += 5;
      }
      text(' ');
      t.baseb = t.manchance;
      text(' ');
      t.baseb = Math.round(t.baseb);
      text('  ');
      if (t.npc.traitaggro <= 24 && t.npc.traitbrawler >= 51) {
        text(' ');
        t.manchance += 5;
        text(' ');
        t.pacibrawl = true;
        text(' ');
      }
      text('  ');
      if (t.npc.kind >= 75 && t.npc.traitbrawler >= 51) {
        text(' ');
        t.manchance += 3;
        text(' ');
        t.kindbrawl = true;
        text(' ');
      }
      text('  ');
      if (t.npc.traitaggro >= 75 && t.npc.melee <= 99) {
        text(' ');
        t.manchance -= 3;
        text(' ');
        t.blood = true;
        text(' ');
      }
      text('  ');
      if (t.npc.traitber >= 1) {
        text(' ');
        t.manchance -= 5;
        text(' ');
        t.ber = true;
        text(' ');
      }
      text('  ');
      if (t.npc.traitpure <= 24) {
        text(' ');
        t.manchance -= 5;
        text(' ');
        t.mal = true;
        text(' ');
      }
      text(' ');
      t.manchance = Math.round(t.manchance);
      text(' ');
      if (t.manchance < 0) {
        t.manchance = 0;
      }
      text(' ');
    }
    el('div', { id: 'wrapper2' }, () => {
      html(
        '<center><h3>- MANHUNTER -</h3></center><hr>' +
          ' This NPC is trained to incapacitate enemies rather than killing them. <br><br><strong>' +
          'EFFECTS</strong><br> • <strong>Base Chance bonus from Manhunter trait:</strong> +',
      );
      show(t.baseb, '_baseb');
      html('%.<br> • ');
      if (t.pacibrawl === true) {
        html('<div class="green">[ACTIVE]</div>');
      } else {
        html('<div class="red">[INACTIVE]</div>');
      }
      html(' Pacifist + Brawler trait combination (+5%). <br> • ');
      if (t.kindbrawl === true) {
        html('<div class="green">[ACTIVE]</div>');
      } else {
        html('<div class="red">[INACTIVE]</div>');
      }
      html(' Brawler trait + Kindness 75+ combination (+3%). <br> • ');
      if (t.blood === true) {
        html('<div class="red">[ACTIVE]</div>');
      } else {
        html('<div class="green">[INACTIVE]</div>');
      }
      html(' Bloodthirsty trait + Melee skill &lt;100 combination penalty (-3%). <br> • ');
      if (t.ber === true) {
        html('<div class="red">[ACTIVE]</div>');
      } else {
        html('<div class="green">[INACTIVE]</div>');
      }
      html(' Berserker trait penalty (-5%). <br> • ');
      if (t.mal === true) {
        html('<div class="red">[ACTIVE]</div>');
      } else {
        html('<div class="green">[INACTIVE]</div>');
      }
      html(' Malevolent trait penalty (-5%). <br> • <strong>Total incapacitation Chance bonus:</strong> +');
      show(t.manchance, '_manchance');
      html(
        '%. <br><br>' +
          ' This trait has a 50% chance of increasing with one point for every incapacitation hit performed in combat situations (ranged and melee). ',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 388) {
    text(' ');
    if (s.quest_bro === 50 || s.quest_bro === 51) {
      html(
        ' Kateryna is worried about her father and has started to distrust her grandmother. What a mess. <br>' +
          '<br> I should wait for Iryna to contact me by letter (Home &gt; Mailbox). ',
      );
    }
    text(' ');
    if (s.quest_bro === 52) {
      text(' Iryna has invited me to a dinner at The Golden Dragon after 5pm (17:00). I should go alone.  ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 389) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>- SWG SCIENTIST -</h3></center><hr>');
      show(t.npc.girlname, '_npc.girlname');
      html(
        " grew up surrounded by the technology and teachings of the Sanguin Wernadskiy Group (SWG), one of the most technologically advanced organizations of the pre-Severance world. From an early age, she was exposed to Old-Earth technology, advanced computer science, cybernetics, artificial intelligence and the scientific principles behind the SWG's vast technological legacy. <br>" +
          '<br>',
      );
      if (t.npc.tech <= 79) {
        text("Even if her general science skill doesn't match that of many other esteemed professors, she is ");
      } else {
        text('In addition to her vast knowledge in simplified Raanic tech, she is also ');
      }
      html(
        'capable of analyzing, repairing and operating sophisticated systems that would be incomprehensible to most people, and she possesses a particular fascination with forgotten technologies and the remnants of Old Earth civilization. <br>' +
          '<br><strong>EFFECTS</strong><br> • +30 Hacking bonus against gates and computers if ',
      );
      show(t.girlname, '_girlname');
      html(
        ' is assigned as a Follower. <br>' +
          ' • Unique dialogues and effects during various quests if assigned as a Follower. <br> • <strong>' +
          'Unique expertise:</strong> ',
      );
      show(t.girlname, '_girlname');
      html(
        ' earns an additional +$40/day if assigned as a Science Professor at Whitehaven Academy. <br>' +
          ' • <strong>Unique expertise:</strong>' +
          ' Nanite tube output is increased by 200% if assigned as a Janitor. <br>',
      );
    });
    s.tutorial = 0;
  }
  text(' ');
  if (
    s.tutorial === 180 ||
    s.tutorial === 174 ||
    s.tutorial === 175 ||
    s.tutorial === 218 ||
    s.tutorial === 178 ||
    s.tutorial === 390 ||
    (s.tutorial >= 391 && s.tutorial <= 395)
  ) {
    el('div', { id: 'wrapper2' }, () => {
      if (s.tutorial === 180) {
        html(
          '<center><h3>SURESHOT IMPLANT</h3></center><hr> A bionic eye that provides a noticeable <strong>' +
            'hit chance bonus (+75)</strong>' +
            ' in all ranged combat encounters. The implant begins to malfunction if the host enters septic shock or suffers severe physical trauma (Health reaches 9 or less). ',
        );
      }
      text(' ');
      if (s.tutorial === 175) {
        if (t.npcread === true) {
          t.hilevel = t.npc.himp;
        } else {
          t.hilevel = s.plimp[1];
        }
        el('center', {}, () => {
          el('h3', {}, () => {
            text('HEALTH IMPLANT (MARK ');
            if (t.hilevel === 1) {
              text('I');
            } else if (t.hilevel === 2) {
              text('II');
            } else if (t.hilevel === 3) {
              text('III');
            }
            text(')');
          });
        });
        html(
          '<hr>' +
            " A muscle-tissue enhancer produced by the famous Daedalus Corporation on Earth. The implant reinforces the host's muscles with an artificial honeycomb structure, significantly improving their strength and resilience. Commonly used by Black Guards and Space Marine officers. <br>" +
            '<br> • +',
        );
        if (t.hilevel === 1) {
          text('25');
        } else if (t.hilevel === 2) {
          text('75');
        } else if (t.hilevel === 3) {
          text('125');
        }
        text(' Maximum Health. ');
      }
      text(' ');
      if (s.tutorial === 174) {
        if (t.npcread === true) {
          t.hilevel = t.npc.healimp;
        } else {
          t.hilevel = s.plimp[0];
        }
        el('center', {}, () => {
          el('h3', {}, () => {
            text('HEALING IMPLANT (MARK ');
            if (t.hilevel === 1) {
              text('I');
            } else if (t.hilevel === 2) {
              text('II');
            } else if (t.hilevel === 3) {
              text('III');
            }
            text(')');
          });
        });
        html(
          '<hr>' +
            ' A nanite-dispersing cybernetic implant that promotes rapid regeneration of damaged cellular tissue. Its stimulatory effects at the sub-molecular level also accelerate oxygen recovery and reduce muscular fatigue. <br>' +
            '<br> • +',
        );
        if (t.hilevel === 1) {
          text('100');
        } else if (t.hilevel === 2) {
          text('200');
        } else if (t.hilevel === 3) {
          text('300');
        }
        html('% Health recovery.<br> • Recover 5-10 extra Stamina points during sleep (per level). ');
        if (t.hilevel === 3) {
          html('<br>• Heals 5 Health points per round during combat.');
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 218) {
        html(
          '<center><h3>JOYCUM IMPLANT</h3></center><hr>' +
            " A small nanomachine implant placed within the prostate that releases fixed doses of 5-HTP and Oxytocin-2 into the host's ejaculatory fluid. The JoyCum implant is designed to remain fully effective for up to 50 years. <br>" +
            '<br>' +
            ' An NPC that swallows your entire load receives a +2 Happiness boost, if her Happiness is 89 or lower. ',
        );
        if (s.joyaddict >= 1 && t.npcread !== true) {
          html('<br><br><strong>UPGRADE:</strong> This implant is currently loaded with ');
          show(s.joyaddict, '$joyaddict');
          html(
            ' doses of a highly addictive substance that might create a semen addiction for NPCs that swallow your load. <br>' +
              '<br>',
          );
          el('center', {}, () => {
            html('<strong>CURRENT STATUS (UPGRADE)</strong><br>');
            el('style', {}, () => {
              text(' \t\t.green a.link-internal {color: green;} \t');
            });
            if (s.ownjoyaddict === 1) {
              el('div', { class: 'green' }, () => {
                action('ON', () => {
                  text(' ');
                  s.ownjoyaddict = 0;
                  text(' ');
                  s.tutorial = 218;
                  text(' ');
                  popup('QuestTexts');
                  text(' ');
                });
              });
            } else {
              text(' ');
              action('OFF', () => {
                text(' ');
                s.ownjoyaddict = 1;
                text(' ');
                s.tutorial = 218;
                text(' ');
                popup('QuestTexts');
                text(' ');
              });
              text(' ');
            }
            html('<br>');
          });
        }
        text(' ');
      }
      text(' ');
      if (s.tutorial === 178) {
        html(
          '<center><h3>EVERCOCK IMPLANT</h3></center><hr>' +
            " A titanium-flexi steel alloy implant infused with a passively dispersing blend of libido-enhancing compounds. The EverCock implant rapidly restores the host's sexual drive within minutes following ejaculation. <br>" +
            '<br><strong>EFFECTS</strong><br> • Increased cum restoration.<br>' +
            ' • Increased sexual drive regeneration. ',
        );
      }
      text(' ');
      if (s.tutorial === 390) {
        html(
          '<center><h3>PREDATOR LENS</h3></center><hr>' +
            ' The Predator Lens is an advanced combat-grade ocular implant designed to identify movement patterns and vulnerable points with exceptional speed.  <br>' +
            '<br>' +
            " Its integrated targeting assistance significantly improves the user's ability to land critical hits with ranged weapons. The implant's <em>" +
            'distinctly inhuman</em>' +
            ' appearance is difficult to conceal, however, producing the following effects: <br><br>',
        );
        if (t.npcread !== true) {
          html(
            ' • Charm/Persuade penalty (-40) when interacting with Traditionalist NPCs.<br>' +
              ' • Charm/Persuade penalty (-20) when interacting with NPCs whose Science skill is below 50 (stacks with Traditionalist penalty).<br>' +
              " • Dominant/Demanding suggestion bonus (+10) when interacting with NPCs. This bonus is increased to +30 if the NPC's Fear is 6+.<br>" +
              ' • NPCs with Hate 5+ or Anger 5+ receive a +2/day Fear modifier (cap: 15) if their WILLPOWER is below 60.<br>' +
              ' • Senate proposition penalty (-30) if City Control is 10+.<br>' +
              ' • Senate proposition bonus (+20) if City Control <em>and</em> City Prosperity is below 5.<br><br>',
          );
        }
        html(
          ' <strong>COMBAT EFFECTS</strong><br> • Critical Hit modifier for Ranged weapons (+15% chance).<br>' +
            ' • Ranged weapons receive a +30 hit chance modifier.<br>' +
            " • Doesn't suffer combat darkness penalties. ",
        );
      }
      text(' ');
      if (s.tutorial === 391) {
        html(
          '<center><h3>CEREBROCORE</h3></center><hr>' +
            ' Developed by SkyGate Corp during the 2250s, the Cerebrocore was designed to accelerate higher cognitive processing through direct neural stimulation and adaptive memory reinforcement.  <br>' +
            '<br>' +
            ' This highly advanced implant continuously monitors cerebral activity and optimizes the neural pathways associated with reasoning, research and information retention.  <br>' +
            '<br>' +
            ' While installed, the Cerebrocore has a daily chance to permanently increase INTELLIGENCE, Science and Academics through continued use and mental stimulation. <br>' +
            '<br><strong>EFFECTS</strong><br> • Has a 10% daily chance to increase INTELLIGENCE (Cap: 140).<br>' +
            ' • Has a 5% daily chance to increase Academics (Cap: 100).<br>' +
            ' • Has an 8% daily chance to increase Science (Cap: 130). ',
        );
      }
      text(' ');
      if (s.tutorial === 392) {
        html(
          '<center><h3>STRYKER V3 IMPLANT</h3></center><hr>' +
            " The Stryker V3 implant was developed during the 2210s as an alternative to the H.U.L.C. and PAC utility armors that used power cores to enhance the wearer's dexterity and strength. <br>" +
            '<br>' +
            " This implant adds advanced brushless, piston-driven nanite-reinforced micro engines to the joints, using the body's natural heat and fat reserves as fuel.  <br>" +
            '<br>' +
            " Unfortunately, the toll on the wearer's body became too much to justify the efficiency vs atrophy factor and the project was officially scrapped in 2220. It remained a very popular implant for wealthy amateur sportsmen and within the elite circles of age hackers.  <br>" +
            '<br> The Stryker V3 implant adds a <strong>+20 damage bonus</strong> to all <em>Power strikes</em>' +
            ' in melee combat but the extreme eruption of kinetic force also costs 3 Health points per attack. ',
        );
      }
      text(' ');
      if (s.tutorial === 393) {
        html(
          '<center><h3>EROSYN IMPLANT</h3></center><hr>' +
            ' The Erosyn implant enhances female sexual sensitivity through targeted neural stimulation, which greatly heightens <strong>' +
            'Arousal (+4-8/day)</strong>' +
            ' and pleasure responses. Originally developed to treat sexual dysfunction. <br><br><strong>' +
            'EFFECTS</strong><br> • ',
        );
        show(t.girlname, '_girlname');
        html(' starts the day with a random Arousal modifier (+4 to +8).<br> • Seducing or Persuading ');
        show(t.girlname, '_girlname');
        text(' into having sex receive a +30 chance modifier. ');
      }
      text(' ');
      if (s.tutorial === 394) {
        html(
          '<center><h3>NEUROSTRIDE IMPLANT</h3></center><hr>' +
            ' The Neurostride implant enhances lower-body coordination through direct neuromuscular stimulation and adaptive signal routing. It sharpens motor control, improves balance and allows the wearer to execute precise movements with greater speed and efficiency.  <br>' +
            '<br><strong>EFFECTS</strong><br>' +
            " • DEXTERITY caps at 150 (instead of 130) for NPCs with body frame 'Muscular' or lower. ",
        );
      }
      text(' ');
      if (s.tutorial === 395) {
        html(
          '<center><h3>SHOCKFRAME IMPLANT</h3></center><hr>' +
            ' The Shockframe implant, a Russian-PAC intervention from the 2190s, reinforces the lower body with impact-absorbing supports and internal structural bracing designed to withstand severe physical trauma. Its reinforced framework helps distribute kinetic force across the hips, pelvis and legs, reducing the strain placed on vulnerable biological tissue.  <br>' +
            '<br><strong>EFFECTS</strong><br> • Increases Maximum HEALTH (+15). ',
        );
      }
      html('<br><br>');
      if (t.npcread !== true) {
        html(' <strong>SYNTHETIC LOAD</strong><br>');
        t.level = s.mcsynth;
        t.level2 = s.mcsynth / 2;
        t.level2 = Math.round(t.level2);
        html('<strong>Cybernetic Augmentation Level:</strong> ');
        if (s.mcsynth <= 9) {
          text(' Very low ');
        } else if (s.mcsynth <= 19) {
          text(' Baseline ');
        } else if (s.mcsynth <= 39) {
          text(' Altered ');
        } else if (s.mcsynth <= 59) {
          text(' Integrated ');
        } else if (s.mcsynth <= 99) {
          text(' Post-organic ');
        } else {
          text(' Synthetic entity ');
        }
        text(' (');
        show(s.mcsynth, '$mcsynth');
        html('/100) <br><br><strong>EFFECTS FROM SYNTHETIC LOAD</strong><br>');
        if (t.level >= 20) {
          text(' • Charm/Seduction penalty (-');
          show(t.level2, '_level2');
          html(') when interacting with non-Techies.<br>');
        }
        text(' ');
        if (t.level >= 40) {
          text(' • Incantations cost ');
          if (t.level >= 70) {
            text('triple');
          } else {
            text('double');
          }
          html(' WILLPOWER.<br> • Chance modifier (+10) for most Demand from/Frighten NPC situations. <br>');
        }
        text(' ');
        if (t.level >= 50) {
          html(' • Hacking chance modifier (+20).<br>');
        }
        text(' ');
        if (t.level >= 60) {
          html(
            ' • CHARISMA is decreased by -1 point/day down to a minimum of 70.<br> • <strong>' +
              'Synthetic Resilience:</strong> Maximum Health increased (+5).<br>',
          );
        }
        text(' ');
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 401) {
    t.docshow = 90;
    t.techskill = 0;
    t.medskill = 0;
    t.fromprest = 0;
    t.disloss = 0;
    if (t.npc.tech >= 80) {
      t.docshow += 5;
      t.techskill += 5;
      text(' ');
    }
    if (t.npc.discipline >= 80) {
      t.docshow += 15;
      text(' ');
      t.disloss += 15;
      text(' ');
    }
    if (t.npc.prest >= 100) {
      t.docshow += 5;
      t.fromprest += 5;
      text(' ');
    }
    if (t.npc.prest >= 300) {
      t.docshow += 25;
      t.fromprest += 25;
      text(' ');
    }
    if (t.npc.docrep >= 1) {
      t.docshow += t.npc.docrep;
    }
    if (t.npc.med >= 90) {
      t.docshow += 15;
      t.medskill += 15;
      text(' ');
    }
    if (t.npc.med >= 100) {
      t.docshow += 25;
      t.medskill += 25;
      text(' ');
    }
    if (t.npc.med >= 120) {
      t.docshow += 100;
      t.medskill += 100;
      text(' ');
    }
    if (t.npc.girlid === 13 && s.quest_cat >= 24 && s.quest_cat <= 25) {
      t.docshow += 100;
      text(' ');
    }
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>DOCTOR</h3></center><hr>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'questright padd70left future tex18px' }, () => {
          html('<strong>Daily income:</strong>');
          el('div', { class: 'green' }, () => {
            text('+$');
            show(t.docshow, '_docshow');
          });
          html('<br><strong>Hours:</strong> 9 a.m. to 4 p.m.<br><strong>Required skill:</strong> ');
          if (t.npc.med >= 70) {
            html('<div class="green">Medicine (70+)</div>');
          } else {
            html('<div class="red">Medicine (70+)</div>');
          }
        });
        html(
          '<div class="questleft future tex18px"> <strong>Age:</strong> 18+<br> <strong>Risks:</strong>' +
            ' <div class="green">None</div> </div>',
        );
      });
      html('<br>');
      show(t.girlname, '_girlname');
      text(' ');
      if (t.dayblock === 33) {
        text('is');
      } else {
        text('will be');
      }
      text(
        " appointed as a doctor at Crystal Heights' hospital, providing medical care, diagnosing illnesses and treating patients throughout ",
      );
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' assigned shifts. <br><br><strong>BASE INCREASE CHANCES</strong><br> • <strong>Science:</strong>' +
          ' 5% chance/day (cap: 100).  <br> • <strong>Medicine:</strong> 10% chance/day (cap: 130).  <br>' +
          ' • <strong>Discipline:</strong> 5% chance/day (cap: 90).  <br> • <strong>INTELLIGENCE:</strong>' +
          ' 7% chance/day (cap: 110).  <br> • <strong>Prestige:</strong> 6% chance/day (cap: 1,000).  <br><br>' +
          '<strong>OTHER NOTES</strong><br> • <strong>Stamina cost:</strong> -10.<br> • <strong>' +
          'Base income:</strong> $90.<br> • <strong>From Medicine skill:</strong> +$',
      );
      show(t.medskill, '_medskill');
      html('.<br> • <strong>From Science skill:</strong> +$');
      show(t.techskill, '_techskill');
      html('.<br> • <strong>From Prestige:</strong> +$');
      show(t.fromprest, '_fromprest');
      html('.<br> • <strong>From Discipline:</strong> +$');
      show(t.disloss, '_disloss');
      html('.<br>');
      if (t.npc.girlid === 13 && s.quest_cat >= 24 && s.quest_cat <= 25) {
        html('• <strong>Fetid Blindness Hero:</strong> +$100.<br>');
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 402) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>NURSE</h3></center><hr>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'questright padd70left future tex18px' }, () => {
          html(
            '<strong>Daily income:</strong><div class="green">+$55</div><br><strong>Hours:</strong>' +
              ' 9 a.m. to 4 p.m.<br><strong>Required skill:</strong> ',
          );
          if (t.npc.med >= 35) {
            html('<div class="green">Medicine (35+)</div>');
          } else {
            html('<div class="red">Medicine (35+)</div>');
          }
        });
        html(
          '<div class="questleft future tex18px"> <strong>Age:</strong> 16+<br> <strong>Risks:</strong>' +
            ' <div class="green">None</div> </div>',
        );
      });
      html('<br>');
      show(t.girlname, '_girlname');
      text(' ');
      if (t.dayblock === 29) {
        text('is');
      } else {
        text('will be');
      }
      text(
        " appointed as a nurse at Crystal Heights' hospital, assisting doctors, administering treatments and monitoring patients throughout ",
      );
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(
        ' assigned shifts. <br><br><strong>BASE INCREASE CHANCES</strong><br> • <strong>Medicine:</strong>' +
          ' 10% chance/day (cap: 80).  <br> • <strong>Discipline:</strong> 10% chance/day (cap: 90).  <br>' +
          ' • <strong>INTELLIGENCE:</strong> 2% chance/day (cap: 90).  <br><br><strong>OTHER NOTES</strong><br>' +
          ' • <strong>Stamina cost:</strong> -15.<br>',
      );
      if (t.npc.girlid === 13 && s.quest_cat >= 24 && s.quest_cat <= 25) {
        html('• <strong>Fetid Blindness Hero:</strong> +$45.<br>');
      }
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 403) {
    el('div', { id: 'wrapper2' }, () => {
      html('<center><h3>COMPLETED RESEARCH PROJECTS</h3></center><hr>');
      print(s.pastres.join('<br>'));
    });
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 404) {
    text(' ');
    if (s.quest_safranek <= 19) {
      html(
        ' Dr. Safranek asked me to help him collect research data by attaching an electrical device to an anal hook during a bondage session and then leave the girl overnight down in the training room. When the memory is full, Dr. Safranek wants the data returned. <br>' +
          '<br>',
      );
      el('center', {}, () => {
        html('<strong>PROGRESS</strong><br>');
        el('progress', { value: String(s.quest_safranek), max: '19' });
      });
    }
    text(' ');
    if (s.quest_safranek === 20) {
      html(
        ' I have collected enough data and should return the device to Dr. Safranek (Crystal Heights &gt; Hospital). <br>' +
          '<br>' +
          " If it's currently attached to an anal hook in an ongoing bondage session, I need to disconnect it before bringing the module to CHH. ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 405) {
    text(' ');
    if (s.quest_docscav >= 1 && s.quest_docscav <= 49) {
      html(
        " Dr. Commodore has tasked me with gathering a decent supply of Silkleaf from the forests surrounding Gritter's Cove. The area is considered extremely hazardous - I should bring a sizeable and well-armed crew. <br>" +
          "<br> Start gathering by going to Gritter's Cove &gt; Investigate Area &gt; Gather Silkleaf. <br><br>",
      );
      el('center', {}, () => {
        html('<strong>PROGRESS</strong><br>');
        el('progress', { value: String(s.quest_docscav), max: String(s.docscavamount) });
      });
    }
    text(' ');
    if (s.quest_docscav === 50) {
      text(' I have gathered enough Silkleaf for now and should head back to the CHH with my harvest. ');
    }
    text(' ');
  }
  text(' ');
  if (s.tutorial === 16102) {
    el('div', { class: 'written' }, () => {
      html("<b>THE BLADE'S LEGACY</b><br><br>");
      print(setup.raanaLaraJournalV16102());
    });
  }
  text(' ');
  if (s.tutorial === 16106) {
    html('<div id="wrapper2"> <center><h3>- WAY OF THE BLADE -</h3></center> <hr> +5 Melee Damage. </div>');
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 16113) {
    html(
      '<div id="wrapper2"> <center><h3>- OUTCOME DETAILS -</h3></center> <hr> <strong>Love:</strong>' +
        ' +2 Affection per day. Lara remains a slave.<br><br> <strong>Willpower:</strong>' +
        ' Affection is capped at 40. Serious risk of game over.<br><br> <strong>Dominant:</strong>' +
        ' Affection is capped at 40. Serious risk of game over.<br><br> <strong>Mercenary:</strong>' +
        ' Lara becomes your servant, gains a unique trait, requires a minimum daily salary of $150, and suffers penalties when assigned to disliked jobs.<br>' +
        '<br> <strong>Neutral:</strong> Lara becomes your servant. No special bonuses or penalties. </div>',
    );
    s.tutorial = 0;
  }
  text(' ');
  if (s.tutorial === 16108) {
    html(
      '<div id="wrapper2"> <center><h3>- EVIL BITCH -</h3></center> <hr>' +
        ' Ruthless and defiant, she takes pleasure in the suffering of others. She respects strength of character and has nothing but contempt for those she considers weak. <br>' +
        '<br>' +
        ' She enjoys killing her enemies and tormenting those unfortunate enough to share a room with her. <br>' +
        '<br> <strong>EFFECTS</strong><br>' +
        " • Actions targeting her suffer penalties based on the difference between her Willpower and the MC's Willpower.<br>" +
        ' • Always kills enemies she personally defeats, never taking captives.<br>' +
        ' • Gains +1 Affection and Happiness for every enemy she personally kills.<br>' +
        ' • Gains Affection and Happiness by tormenting her roommates in shared private rooms, reducing their Willpower, Happiness and Affection.<br>' +
        ' • Cannot be assigned to prostitution jobs.<br>' +
        ' • This trait is permanently removed if she is married to the MC and has Undying Affection. </div>',
    );
    s.tutorial = 0;
  }
}
