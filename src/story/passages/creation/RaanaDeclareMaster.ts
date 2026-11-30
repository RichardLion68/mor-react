// Migrated from Twine passage "RaanaDeclareMaster" (tags: nobr gray no-transition).
import { action, el, goto, html, include, print, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaDeclareMaster', tags: ['nobr', 'gray', 'no-transition'] };

export default function p_RaanaDeclareMaster() {
  include('MCPower');
  setup.raanaEnsureMaster();
  setup.raanaEnsureLoyalty();
  el('style', {}, () => {
    text(
      " .raana-master-wrap{font-family:Future,serif;font-size:15px;border:solid 9px #5b0d00;background-image:url('Pics/background.jpg');background-repeat:no-repeat;background-size:cover;padding:24px 34px;width:1320px;height:750px;margin:0 auto;color:black;box-sizing:border-box;overflow:hidden} .raana-master-title{text-align:center;margin-bottom:18px}.raana-master-stats{display:flex;justify-content:center;gap:20px;margin:0 auto 14px}.raana-master-stats .resholderbig3{float:none;margin:0}.raana-master-methods{display:flex;align-items:flex-start;justify-content:space-between;gap:28px;margin:24px 22px 0}.raana-master-method{width:31%;text-align:center;box-sizing:border-box;padding:0 10px;line-height:1.45}.raana-master-method-title{font-size:18px;font-weight:bold;margin-bottom:12px}.raana-master-reason{margin-top:10px;min-height:42px}.raana-master-result{text-align:center;margin:10px 60px}.raana-master-back{text-align:center;margin-top:18px} ",
    );
  });
  el('div', { class: 'raana-master-wrap' }, () => {
    t.key = s.raanaMasterTarget;
    t.meta = setup.raanaMasterMeta(t.key);
    if (t.meta === null) {
      html(
        '<div class="raana-master-title"><div class="tex20px"><strong>DECLARE MASTER</strong></div></div><br>' +
          '<br><center><div class="red">No valid faction selected.</div></center><br><br>',
      );
      el('center', {}, () => {
        action('Back', () => {
          goto('Factions');
        });
      });
    } else {
      t.snap = setup.raanaMasterSnapshot(t.key);
      t.force = setup.raanaMasterEligibility(t.key, 'force');
      t.coup = setup.raanaMasterEligibility(t.key, 'coup');
      t.over = setup.raanaMasterEligibility(t.key, 'overwhelming');
      el('div', { class: 'raana-master-title' }, () => {
        html('<div class="tex20px"><strong>DECLARE MASTER</strong></div>');
        el('div', { class: 'tex17px' }, () => {
          el('strong', {}, () => {
            print(t.snap.name);
          });
        });
      });
      el('div', { class: 'raana-master-stats' }, () => {
        el('div', { class: 'resholderbig3 center' }, () => {
          html('<strong>- MC POWER -</strong><br><div class="tex5px padd10side"><hr></div>');
          el('div', { class: 'tex19px padd5top' }, () => {
            el('strong', {}, () => {
              print(setup.formatNumber(t.snap.mcPower));
            });
          });
        });
        el('div', { class: 'resholderbig3 center' }, () => {
          html('<strong>- FACTION POWER -</strong><br><div class="tex5px padd10side"><hr></div>');
          el('div', { class: 'tex19px padd5top' }, () => {
            el('strong', {}, () => {
              print(setup.formatNumber(t.snap.targetPower));
            });
          });
        });
        el('div', { class: 'resholderbig3 center' }, () => {
          html('<strong>- FORT SERA POWER -</strong><br><div class="tex5px padd10side"><hr></div>');
          el('div', { class: 'tex19px padd5top' }, () => {
            el('strong', {}, () => {
              print(setup.formatNumber(t.snap.seraPower));
            });
          });
        });
      });
      el('div', { class: 'raana-master-stats' }, () => {
        el('div', { class: 'resholderbig3 center' }, () => {
          html('<strong>- STANDING -</strong><br><div class="tex5px padd10side"><hr></div>');
          el('div', { class: 'tex19px padd5top' }, () => {
            el('strong', {}, () => {
              print(t.snap.standing);
            });
          });
        });
        el('div', { class: 'resholderbig3 center' }, () => {
          html('<strong>- LOYALTY -</strong><br><div class="tex5px padd10side"><hr></div>');
          el('div', { class: 'tex19px padd5top' }, () => {
            if (t.snap.loyalty === null) {
              html('<strong>N/A</strong>');
            } else {
              el('strong', {}, () => {
                print(t.snap.loyalty);
                text('/200');
              });
            }
          });
        });
        el('div', { class: 'resholderbig3 center' }, () => {
          html('<strong>- WAR STATUS -</strong><br><div class="tex5px padd10side"><hr></div>');
          el('div', { class: 'tex16px padd5top' }, () => {
            if (t.snap.atWar) {
              html('<div class="red"><strong>AT WAR</strong></div>');
            } else {
              html('<strong>Peace</strong>');
            }
          });
        });
      });
      if (t.snap.religious) {
        el('center', {}, () => {
          html('<strong>Religious requirement:</strong> ');
          if (t.snap.faithOk && t.snap.devotionOk) {
            html('<span class="green">Satisfied (correct faith, Devotion 130)</span>');
          } else {
            html('<span class="red">Requires the correct faith and Devotion 130</span>');
          }
        });
      }
      text(' ');
      if (s.raanaMasterResult !== undefined) {
        el('div', { class: 'raana-master-result' }, () => {
          if (s.raanaMasterResult.ok) {
            html(
              '<div class="green tex18px"><strong>ACTION COMMITTED</strong></div>' +
                'The takeover will be resolved during the coming night and reported as a Global Political Event.',
            );
          } else {
            el('div', { class: 'red' }, () => {
              html('<strong>Cannot proceed:</strong> ');
              print(s.raanaMasterResult.reason);
            });
          }
        });
      }
      text(' ');
      if (setup.raanaMasterOwned(t.key)) {
        html(
          '<br><center><div class="green tex20px"><strong>THIS FACTION IS UNDER YOUR CONTROL</strong></div><br>' +
            'Its Power now contributes to MC Power. Its Loyalty can still rise, but can no longer fall.</center>',
        );
      } else {
        el('div', { class: 'raana-master-methods' }, () => {
          el('div', { class: 'raana-master-method' }, () => {
            html(
              '<div class="raana-master-method-title">CONQUEST BY FORCE</div>' +
                "Requires Standing 150, Loyalty 200 and MC Power higher than the faction's Power.<br>" +
                'The conquered faction loses 50% of its Power. Fort Sera loses 25% of its Power.',
            );
            el('div', { class: 'raana-master-reason' }, () => {
              if (t.force.ok) {
                action('CONQUER BY FORCE', () => {
                  s.raanaMasterResult = setup.raanaMasterSchedule(t.key, 'force');
                  goto('RaanaDeclareMaster');
                });
              } else {
                html('<p class="ulsmallused">CONQUER BY FORCE</p>');
                el('div', { class: 'red' }, () => {
                  print(t.force.reason);
                });
              }
            });
          });
          el('div', { class: 'raana-master-method' }, () => {
            html(
              '<div class="raana-master-method-title">COUP</div>' +
                "Requires Standing 150, Loyalty 200 and MC Power at least twice the faction's Power.<br>" +
                'The conquered faction keeps all of its Power. Fort Sera loses 25% of its Power.',
            );
            el('div', { class: 'raana-master-reason' }, () => {
              if (t.coup.ok) {
                action('STAGE COUP', () => {
                  s.raanaMasterResult = setup.raanaMasterSchedule(t.key, 'coup');
                  goto('RaanaDeclareMaster');
                });
              } else {
                html('<p class="ulsmallused">STAGE COUP</p>');
                el('div', { class: 'red' }, () => {
                  print(t.coup.reason);
                });
              }
            });
          });
          el('div', { class: 'raana-master-method' }, () => {
            html(
              '<div class="raana-master-method-title">OVERWHELMING SUPERIORITY</div>' +
                "MC Power must be at least ten times the faction's Power. Standing and Loyalty are ignored.<br>" +
                'Fort Sera loses 50% of its Power. Religious factions cannot be taken through this route.',
            );
            el('div', { class: 'raana-master-reason' }, () => {
              if (t.over.ok) {
                action('FORCE SUBMISSION', () => {
                  s.raanaMasterResult = setup.raanaMasterSchedule(t.key, 'overwhelming');
                  goto('RaanaDeclareMaster');
                });
              } else {
                html('<p class="ulsmallused">FORCE SUBMISSION</p>');
                el('div', { class: 'red' }, () => {
                  print(t.over.reason);
                });
              }
            });
          });
        });
      }
      el('div', { class: 'raana-master-back' }, () => {
        action('BACK TO FACTION', () => {
          if (s.raanaFactionExit !== undefined) {
            s.return = s.raanaFactionExit;
          }
          goto('Factions');
        });
      });
    }
  });
}
