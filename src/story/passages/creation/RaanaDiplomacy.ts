// Migrated from Twine passage "RaanaDiplomacy" (tags: nobr gray no-transition).
import { action, capture, el, goto, html, include, link, print, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'RaanaDiplomacy', tags: ['nobr', 'gray', 'no-transition'] };

export default function p_RaanaDiplomacy() {
  if (setup.raanaExpandedEnabledV1677('wars')) {
    text('  ');
    include('MCPower');
    setup.raanaEnsureMaster();
    setup.raanaEnsureWar();
    setup.raanaWarEnforceDomainRestrictions();
    setup.raanaWarMarkReportSeen();
    el('style', {}, () => {
      text(
        " .raana-dip-wrap{font-family:Future,serif;font-size:14px;border:solid 9px #5b0d00;background-image:url('Pics/background.jpg');background-repeat:no-repeat;background-size:cover;width:1320px;height:750px;margin:0 auto;color:black;box-sizing:border-box;overflow:hidden;padding:18px 26px 22px} .raana-dip-head{display:grid;grid-template-columns:220px 1fr 220px;align-items:center;height:52px;margin-bottom:8px} .raana-dip-title{text-align:center;font-size:20px;font-weight:bold} .raana-dip-back{text-align:right} .raana-dip-back a{display:inline-block;background:#781b18;color:white;padding:8px 16px;border:1px solid #4a0d0b;text-decoration:none} .raana-dip-body{height:640px;overflow-y:auto;overflow-x:hidden;padding:0 12px 18px 4px;box-sizing:border-box} .raana-dip-info{text-align:center;line-height:1.45;margin:4px auto 14px;max-width:1000px} .raana-dip-result{text-align:center;margin:10px auto 14px} .raana-dip-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;width:900px;margin:0 auto 18px} .raana-dip-stat{border:1px solid #6b2a1e;padding:12px;text-align:center;min-height:72px;box-sizing:border-box;background:rgba(255,255,255,.10)} .raana-dip-section{text-align:center;font-size:17px;font-weight:bold;margin:16px 0 8px} .raana-dip-wars{text-align:center;margin:0 auto 14px;line-height:1.45} .raana-dip-targets{width:1120px;margin:0 auto} .raana-dip-target{display:grid;grid-template-columns:410px 180px 470px;gap:20px;align-items:center;min-height:58px;border-bottom:1px solid #8b7968;padding:7px 12px;box-sizing:border-box} .raana-dip-target-name{font-size:16px;line-height:1.35} .raana-dip-target-status{text-align:center;font-size:16px} .raana-dip-target-action{text-align:right} .raana-dip-bottom{text-align:center;margin:22px 0 8px} ",
      );
    });
    el('div', { class: 'raana-dip-wrap' }, () => {
      el('div', { class: 'raana-dip-head' }, () => {
        html('<div></div><div class="raana-dip-title">HOUSE DIPLOMACY</div>');
        el('div', { class: 'raana-dip-back' }, () => {
          if (s.raanaDiplomacyActor === 'mc') {
            text(' ');
            action('BACK TO HOUSE', () => {
              if (s.raanaFactionExit !== undefined) {
                s.return = s.raanaFactionExit;
              }
              s.activefac = 13;
              goto('Factions');
            });
            text(' ');
          } else {
            text(' ');
            action('BACK TO FACTION', () => {
              if (s.raanaFactionExit !== undefined) {
                s.return = s.raanaFactionExit;
              }
              goto('Factions');
            });
            text(' ');
          }
        });
      });
      el('div', { class: 'raana-dip-body' }, () => {
        if (setup.raanaWarUnlocked() !== true) {
          html(
            '<div class="raana-dip-info">' +
              'The dynamic House-conflict system becomes available after your first successful Master takeover.</div>',
          );
        } else {
          text(' ');
          if (s.raanaDiplomacyActor === undefined) {
            s.raanaDiplomacyActor = 'mc';
          }
          text(' ');
          t.raanaActor = s.raanaDiplomacyActor;
          text(' ');
          if (setup.raanaWarActorControllable(t.raanaActor) !== true) {
            html('<div class="raana-dip-info"><span class="red">This House is not under your control.</span></div>');
          } else {
            t.raanaActorInfo = setup.raanaWarActorInfo(t.raanaActor);
            t.raanaWars = setup.raanaWarWarsForActor(t.raanaActor);
            el('div', { class: 'raana-dip-info' }, () => {
              html('<strong>Influence:</strong> ');
              print(setup.formatNumber(s.credit));
              html(
                ' &nbsp; | &nbsp; <strong>Declare war:</strong> 15,000 Influence &nbsp; | &nbsp; <strong>' +
                  'Make peace:</strong> 15,000 Influence.<br>' +
                  ' Republic declarations against Underworld or House Carozza are free. ',
              );
            });
            if (s.raanaDiplomacyResult !== undefined) {
              el('div', { class: 'raana-dip-result' }, () => {
                if (s.raanaDiplomacyResult.ok) {
                  el('span', { class: 'green' }, () => {
                    el('strong', {}, () => {
                      print(s.raanaDiplomacyResult.message);
                    });
                  });
                } else {
                  el('span', { class: 'red' }, () => {
                    el('strong', {}, () => {
                      print(s.raanaDiplomacyResult.reason);
                    });
                  });
                }
              });
            }
            el('div', { class: 'raana-dip-stats' }, () => {
              el('div', { class: 'raana-dip-stat' }, () => {
                html('<strong>ACTIVE HOUSE</strong><br><br>');
                el('span', { class: 'tex17px' }, () => {
                  el('strong', {}, () => {
                    print(t.raanaActorInfo.name);
                  });
                });
              });
              el('div', { class: 'raana-dip-stat' }, () => {
                html('<strong>HOUSE POWER</strong><br><br>');
                el('span', { class: 'tex19px' }, () => {
                  el('strong', {}, () => {
                    print(setup.formatNumber(t.raanaActorInfo.power));
                  });
                });
              });
              el('div', { class: 'raana-dip-stat' }, () => {
                html('<strong>CURRENT WARS</strong><br><br>');
                el('span', { class: 'tex19px' }, () => {
                  el('strong', {}, () => {
                    print(t.raanaWars.length);
                  });
                });
              });
            });
            el('div', { class: 'raana-dip-wars' }, () => {
              html('<strong>Current wars:</strong> ');
              if (t.raanaWars.length === 0) {
                text('none');
              } else {
                for (t.raanaW of values(t.raanaWars)) {
                  html('<br>- ');
                  print(t.raanaW.name);
                }
              }
            });
            html('<div class="raana-dip-section">DIPLOMATIC TARGETS</div>');
            t.raanaTargets = setup.raanaWarTargetList(t.raanaActor);
            el('div', { class: 'raana-dip-targets' }, () => {
              for (t.raanaT of values(t.raanaTargets)) {
                text(' ');
                t.raanaTargetKey = t.raanaT.key;
                t.raanaTargetName = t.raanaT.name;
                text(' ');
                capture(['raanaTargetKey _raanaTargetName'], () => {
                  el('div', { class: 'raana-dip-target' }, () => {
                    el('div', { class: 'raana-dip-target-name' }, () => {
                      el('strong', {}, () => {
                        print(t.raanaTargetName);
                      });
                      html('<br>Power: ');
                      print(setup.formatNumber(setup.raanaWarActorPower(t.raanaTargetKey)));
                    });
                    el('div', { class: 'raana-dip-target-status' }, () => {
                      if (setup.raanaWarIsAtWar(t.raanaActor, t.raanaTargetKey)) {
                        html('<span class="red"><strong>AT WAR</strong></span>');
                      } else {
                        text('Peace');
                      }
                    });
                    el('div', { class: 'raana-dip-target-action' }, () => {
                      if (setup.raanaWarIsAtWar(t.raanaActor, t.raanaTargetKey)) {
                        text(' ');
                        if (s.credit >= 15000) {
                          action('MAKE PEACE (-15,000 Influence)', () => {
                            s.raanaDiplomacyResult = setup.raanaWarMakePeace(t.raanaActor, t.raanaTargetKey);
                            goto('RaanaDiplomacy');
                          });
                        } else {
                          html('<span class="red">MAKE PEACE (-15,000 Influence)</span>');
                        }
                        text(' ');
                      } else {
                        text(' ');
                        t.raanaWarCost = setup.raanaWarDeclareCost(t.raanaActor, t.raanaTargetKey);
                        text(' ');
                        if (t.raanaTargetKey === 'republic') {
                          text(' ');
                          if (s.mcpower >= 15000) {
                            action(
                              () => {
                                text('setup.raanaWarDeclareLabel(');
                                show(t.raanaActor, '_raanaActor');
                                text(',');
                                show(t.raanaTargetKey, '_raanaTargetKey');
                                text(')');
                              },
                              () => {
                                s.raanaDiplomacyResult = setup.raanaWarDeclare(t.raanaActor, t.raanaTargetKey);
                                goto('RaanaDiplomacy');
                              },
                            );
                          } else {
                            html('<span class="red">DECLARE WAR (requires MC Power 15,000; all Influence)</span>');
                          }
                          text(' ');
                        } else if (s.credit >= t.raanaWarCost) {
                          action(
                            () => {
                              text('setup.raanaWarDeclareLabel(');
                              show(t.raanaActor, '_raanaActor');
                              text(',');
                              show(t.raanaTargetKey, '_raanaTargetKey');
                              text(')');
                            },
                            () => {
                              s.raanaDiplomacyResult = setup.raanaWarDeclare(t.raanaActor, t.raanaTargetKey);
                              goto('RaanaDiplomacy');
                            },
                          );
                        } else {
                          el('span', { class: 'red' }, () => {
                            print(setup.raanaWarDeclareLabel(t.raanaActor, t.raanaTargetKey));
                          });
                        }
                        text(' ');
                      }
                    });
                  });
                });
                text(' ');
              }
            });
            el('div', { class: 'raana-dip-bottom' }, () => {
              if (t.raanaActor === 'mc') {
                text(' ');
                action('BACK TO HOUSE', () => {
                  if (s.raanaFactionExit !== undefined) {
                    s.return = s.raanaFactionExit;
                  }
                  s.activefac = 13;
                  goto('Factions');
                });
                text(' ');
              } else {
                text(' ');
                action('BACK TO FACTION', () => {
                  if (s.raanaFactionExit !== undefined) {
                    s.return = s.raanaFactionExit;
                  }
                  goto('Factions');
                });
                text(' ');
              }
            });
          }
          text(' ');
        }
      });
    });
  } else {
    text(' ');
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        html('<div class="headsign">HOUSE WARS</div><br>Wars are disabled in House Wars options.<br><br>');
        link('Return', 'House');
      });
    });
    text(' ');
  }
}
