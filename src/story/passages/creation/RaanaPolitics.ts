// Migrated from Twine passage "RaanaPolitics" (tags: nobr gray no-transition).
import { action, capture, el, goto, html, include, link, print, replace, s, setup, t, text, values } from '../../api';

export const meta = { name: 'RaanaPolitics', tags: ['nobr', 'gray', 'no-transition'] };

export default function p_RaanaPolitics() {
  if (setup.raanaModuleEnabledV16146('house_politics')) {
    text('  ');
    include('MCPower');
    setup.raanaEnsurePolitics();
    setup.raanaPoliticsClampCity();
    el('style', {}, () => {
      text(
        " .raana-politics-wrap{font-family:Future,serif;font-size:14px;border:solid 9px #5b0d00;background-image:url('Pics/background.jpg');background-repeat:no-repeat;background-size:cover;width:1320px;height:750px;margin:0 auto;color:black;box-sizing:border-box;overflow:hidden;padding:18px 26px 22px} .raana-politics-head{display:grid;grid-template-columns:220px 1fr 220px;align-items:center;height:52px;margin-bottom:8px} .raana-politics-title{text-align:center;font-size:20px;font-weight:bold} .raana-politics-back{text-align:right}.raana-politics-back a{display:inline-block;background:#781b18;color:#fff;padding:8px 16px;border:1px solid #4a0d0b;text-decoration:none} .raana-politics-body{height:640px;overflow-y:auto;overflow-x:hidden;padding:0 10px 18px 4px;box-sizing:border-box} .raana-politics-summary{text-align:center;margin:4px auto 14px;line-height:1.45} .raana-politics-grid{width:1160px;margin:0 auto} .raana-politics-row{display:grid;grid-template-columns:190px 250px 430px 220px;gap:16px;align-items:center;min-height:104px;border-bottom:1px solid #8b7968;padding:8px 10px;box-sizing:border-box} .raana-politics-name{font-size:18px}.raana-politics-name-line{display:flex;align-items:center;gap:7px}.raana-politics-position{text-align:center}.raana-politics-roll{text-align:center;line-height:1.45}.raana-politics-actions{text-align:center;line-height:2} .raana-politics-info-btn a{display:inline-block;width:18px;height:18px;line-height:17px;text-align:center;border:1px solid #5b0d00;border-radius:50%;font-family:Arial,sans-serif;font-size:12px;font-weight:bold;text-decoration:none;color:#5b0d00;background:rgba(255,255,255,.35)} .raana-politics-info{width:1040px;margin:0 auto 12px;padding:10px 16px;border:1px solid #806c58;background:rgba(241,230,210,.86);box-sizing:border-box} .raana-politics-info-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:7px}.raana-politics-info-cols{display:grid;grid-template-columns:1fr 1fr;gap:24px}.raana-politics-info-title{text-align:center;font-weight:bold;margin-bottom:4px}.raana-politics-info-line{display:grid;grid-template-columns:1fr 82px 170px;gap:8px;padding:2px 0;border-bottom:1px dotted #ab9987}.raana-politics-info-line:last-child{border-bottom:0}.raana-politics-info-value{text-align:right;font-weight:bold}.raana-politics-info-power{text-align:right;font-size:12px}.raana-politics-info-avg{text-align:right;margin-top:5px}.raana-politics-info-owned{font-size:12px;text-align:center;margin-top:8px} .raana-politics-note{text-align:center;width:1050px;margin:18px auto 8px;line-height:1.5} ",
      );
    });
    el('div', { class: 'raana-politics-wrap' }, () => {
      el('div', { class: 'raana-politics-head' }, () => {
        html('<div></div><div class="raana-politics-title">HOUSE POLITICS</div>');
        el('div', { class: 'raana-politics-back' }, () => {
          action('BACK TO HOUSE', () => {
            if (s.raanaFactionExit !== undefined) {
              s.return = s.raanaFactionExit;
            }
            s.activefac = 13;
            goto('Factions');
          });
        });
      });
      el('div', { class: 'raana-politics-body' }, () => {
        t.raanaMcPoliticalPower = setup.raanaPoliticsMcPower();
        t.raanaMcPoliticalWeight = setup.raanaPoliticsMcWeight();
        el('div', { class: 'raana-politics-summary' }, () => {
          html('<strong>MC House total Power:</strong> ');
          print(setup.formatNumber(t.raanaMcPoliticalPower));
          html(' &nbsp; | &nbsp; <strong>Political weight:</strong> ');
          print(t.raanaMcPoliticalWeight.toFixed(3));
          text('   |   neutral reference 5,000 Power. ');
        });
        html('<div id="raana-politics-info"></div>');
        el('div', { class: 'raana-politics-grid' }, () => {
          t.raanaMetrics = setup.raanaPoliticsMetricList();
          for (t.raanaMetric of values(t.raanaMetrics)) {
            text(' ');
            t.raanaMetricKey = t.raanaMetric.key;
            text(' ');
            t.raanaMetricName = t.raanaMetric.name;
            text(' ');
            capture(['raanaMetricKey _raanaMetricName'], () => {
              t.raanaSnap = setup.raanaPoliticsSnapshot(t.raanaMetricKey);
              el('div', { class: 'raana-politics-row' }, () => {
                el('div', {}, () => {
                  el('div', { class: 'raana-politics-name-line' }, () => {
                    el('div', { class: 'raana-politics-name' }, () => {
                      el('strong', {}, () => {
                        print(t.raanaMetricName);
                      });
                    });
                    el('span', { class: 'raana-politics-info-btn' }, () => {
                      action('i', () => {
                        text(' ');
                        replace('#raana-politics-info', () => {
                          t.raanaForces = setup.raanaPoliticsForces(t.raanaMetricKey);
                          el('div', { class: 'raana-politics-info' }, () => {
                            el('div', { class: 'raana-politics-info-head' }, () => {
                              el('div', {}, () => {
                                el('strong', {}, () => {
                                  print(t.raanaMetricName);
                                  text(' — AUTONOMOUS POLITICAL FORCES');
                                });
                              });
                              el('div', {}, () => {
                                action('CLOSE', () => {
                                  replace('#raana-politics-info', () => {});
                                });
                              });
                            });
                            el('div', { class: 'raana-politics-info-cols' }, () => {
                              el('div', {}, () => {
                                html('<div class="raana-politics-info-title green">INCREASE</div>');
                                for (t.raanaForce of values(t.raanaForces.positive)) {
                                  text(' ');
                                  if (t.raanaForce.autonomous === true) {
                                    el('div', { class: 'raana-politics-info-line' }, () => {
                                      el('div', {}, () => {
                                        print(t.raanaForce.name);
                                      });
                                      el('div', { class: 'raana-politics-info-value' }, () => {
                                        print(t.raanaForce.value.toFixed(3));
                                      });
                                      el('div', { class: 'raana-politics-info-power' }, () => {
                                        text('Power ');
                                        print(setup.formatNumber(t.raanaForce.currentPower));
                                        text(' / ');
                                        print(setup.formatNumber(t.raanaForce.initialPower));
                                      });
                                    });
                                  }
                                  text(' ');
                                }
                                el('div', { class: 'raana-politics-info-avg' }, () => {
                                  text('Bloc average: ');
                                  el('strong', {}, () => {
                                    print(t.raanaForces.positiveAverage.toFixed(3));
                                  });
                                });
                              });
                              el('div', {}, () => {
                                html('<div class="raana-politics-info-title red">DECREASE</div>');
                                for (t.raanaForce of values(t.raanaForces.negative)) {
                                  text(' ');
                                  if (t.raanaForce.autonomous === true) {
                                    el('div', { class: 'raana-politics-info-line' }, () => {
                                      el('div', {}, () => {
                                        print(t.raanaForce.name);
                                      });
                                      el('div', { class: 'raana-politics-info-value' }, () => {
                                        print(t.raanaForce.value.toFixed(3));
                                      });
                                      el('div', { class: 'raana-politics-info-power' }, () => {
                                        text('Power ');
                                        print(setup.formatNumber(t.raanaForce.currentPower));
                                        text(' / ');
                                        print(setup.formatNumber(t.raanaForce.initialPower));
                                      });
                                    });
                                  }
                                  text(' ');
                                }
                                el('div', { class: 'raana-politics-info-avg' }, () => {
                                  text('Bloc average: ');
                                  el('strong', {}, () => {
                                    print(t.raanaForces.negativeAverage.toFixed(3));
                                  });
                                });
                              });
                            });
                            t.raanaOwnedForces = t.raanaForces.positive
                              .concat(t.raanaForces.negative)
                              .filter(function (x) {
                                return x.autonomous !== true;
                              });
                            if (t.raanaOwnedForces.length > 0) {
                              el('div', { class: 'raana-politics-info-owned' }, () => {
                                text('MC-controlled and excluded from the autonomous averages: ');
                                for (t.raanaOwnedForce of values(t.raanaOwnedForces)) {
                                  print(t.raanaOwnedForce.name);
                                  if (t.raanaOwnedForce !== t.raanaOwnedForces[t.raanaOwnedForces.length - 1]) {
                                    text(', ');
                                  }
                                }
                                text('. ');
                              });
                            }
                            html(
                              '<div class="raana-politics-info-owned">' +
                                'Political value = current faction Power / its starting Power. Each faction therefore begins at 1.000 regardless of absolute size.</div>',
                            );
                          });
                        });
                        text(' ');
                      });
                    });
                  });
                  text(' Current: ');
                  el('strong', {}, () => {
                    print(t.raanaSnap.value);
                    text(' / 100');
                  });
                });
                el('div', { class: 'raana-politics-position' }, () => {
                  html('<strong>MC HOUSE POSITION</strong><br>');
                  if (t.raanaSnap.position > 0) {
                    html('<span class="green">Increase</span>');
                  } else if (t.raanaSnap.position < 0) {
                    html('<span class="red">Decrease</span>');
                  } else {
                    text('Not selected');
                  }
                });
                el('div', { class: 'raana-politics-roll' }, () => {
                  html('<strong>CITY DAILY ROLL</strong><br>Increase ');
                  print(t.raanaSnap.positiveChance.toFixed(1));
                  text('%   /   Decrease ');
                  print(t.raanaSnap.negativeChance.toFixed(1));
                  html('%<br>');
                  el('span', { class: 'tex12px' }, () => {
                    text('Autonomous factions: +');
                    print(t.raanaSnap.positiveAverage.toFixed(3));
                    text(' / -');
                    print(t.raanaSnap.negativeAverage.toFixed(3));
                    text('   |   Final balance ');
                    print(t.raanaSnap.finalImbalance.toFixed(3));
                  });
                });
                el('div', { class: 'raana-politics-actions' }, () => {
                  if (t.raanaSnap.position !== 1) {
                    action('INCREASE', () => {
                      setup.raanaPoliticsSetPosition(t.raanaMetricKey, 1);
                      goto('RaanaPolitics');
                    });
                  } else {
                    html('<span class="green">INCREASE</span>');
                  }
                  html('<br>');
                  if (t.raanaSnap.position !== -1) {
                    action('DECREASE', () => {
                      setup.raanaPoliticsSetPosition(t.raanaMetricKey, -1);
                      goto('RaanaPolitics');
                    });
                  } else {
                    html('<span class="red">DECREASE</span>');
                  }
                });
              });
            });
            text(' ');
          }
        });
        html(
          '<div class="raana-politics-note">' +
            'Free factions always follow their fixed political alignment. A conquered faction is removed from its autonomous bloc; its Power is already part of MC House Power and therefore follows the MC House positions selected here.</div>',
        );
      });
    });
  } else {
    text(' ');
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        html(
          '<div class="headsign">HOUSE POLITICS</div><br>House Politics is disabled in House Wars options.<br>' +
            '<br>',
        );
        link('Return', 'Factions');
      });
    });
    text(' ');
  }
}
