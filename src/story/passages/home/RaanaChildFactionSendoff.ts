// Migrated from Twine passage "RaanaChildFactionSendoff" (tags: nobr).
import { action, capture, el, goto, html, include, link, print, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'RaanaChildFactionSendoff', tags: ['nobr'] };

export default function p_RaanaChildFactionSendoff() {
  if (setup.raanaExpandedEnabledV1677('children')) {
    text(' ');
    text('   ');
    setup.raanaWarEnforceDomainRestrictions();
    text(' ');
    t.sendNpc = null;
    text(' ');
    for (t.sendCandidate of values(s.npc)) {
      text(' ');
      if (t.sendCandidate.actnpc === s.raanaSendoffNpc) {
        t.sendNpc = t.sendCandidate;
      }
      text(' ');
    }
    el(
      'div',
      {
        style:
          "width:1400px; height:825px; margin:0 auto; position:relative; overflow:hidden; background-image:url('Pics/background.jpg'); background-repeat:no-repeat; background-size:100% 100%; color:black; border:8px solid #625247; box-sizing:border-box;",
      },
      () => {
        html(
          '<div style="position:absolute; inset:18px; border:3px solid #4d3f35; box-sizing:border-box; pointer-events:none;">' +
            '</div>' +
            '<div class="headsign" style="position:absolute; top:22px; left:50%; transform:translateX(-50%); z-index:2;">' +
            'SEND OFF TO A HOUSE</div>',
        );
        el(
          'div',
          {
            style:
              'position:absolute; left:85px; right:85px; top:110px; bottom:88px; overflow-y:auto; text-align:center; z-index:1;',
          },
          () => {
            if (s.raanaSendoffDone === true) {
              el('div', { style: 'margin-top:34px; line-height:1.8; font-size:20px;' }, () => {
                el('strong', {}, () => {
                  show(s.raanaSendoffName, '$raanaSendoffName');
                  text(' has permanently left the household.');
                });
                html('<br><br><strong>Destination:</strong> ');
                show(s.raanaSendoffLabel, '$raanaSendoffLabel');
                html('<br><strong>Profile average:</strong> ');
                show(s.raanaSendoffAverage, '$raanaSendoffAverage');
                html('<br><strong>Standfill:</strong> +');
                show(s.raanaSendoffReward, '$raanaSendoffReward');
                html('<br><strong>Permanent offspring income:</strong> +$');
                show(s.raanaSendoffIncome, '$raanaSendoffIncome');
                html('/day<br>');
                if (s.raanaSendoffLoyaltyText !== undefined && s.raanaSendoffLoyaltyText !== '') {
                  html('<strong>Loyalty / faction effect:</strong> ');
                  show(s.raanaSendoffLoyaltyText, '$raanaSendoffLoyaltyText');
                }
              });
              html('<br><br>');
              el('div', { class: 'ulvendor center' }, () => {
                link('Return to NPC menu', 'SMenu2', () => {
                  s.raanaSendoffDone = false;
                  s.raanaSendoffNpc = null;
                  s.raanaSendoffDest = null;
                  s.menus = 0;
                  s.c_npc = undefined;
                  s.activenpc = undefined;
                  s.activeslot = undefined;
                });
              });
            } else if (t.sendNpc === null || t.sendNpc.state <= 0) {
              html(
                '<div style="margin-top:34px; line-height:1.8; font-size:20px;">' +
                  'This child is no longer available.</div><br><br>',
              );
              el('div', { class: 'ulvendor center' }, () => {
                link('Return', 'SMenu2', () => {
                  s.raanaSendoffNpc = null;
                  s.raanaSendoffDest = null;
                  s.menus = 0;
                  s.c_npc = undefined;
                  s.activenpc = undefined;
                  s.activeslot = undefined;
                });
              });
            } else if (
              t.sendNpc.mychild !== true ||
              t.sendNpc.status !== 9 ||
              t.sendNpc.age < 10 ||
              t.sendNpc.age >= 18
            ) {
              html(
                '<div style="margin-top:34px; line-height:1.8; font-size:20px;">' +
                  'Only your children from age 10 through 17 can be sent to a House through this system.</div><br><br>',
              );
              el('div', { class: 'ulvendor center' }, () => {
                link('Return', 'SMenu2', () => {
                  s.raanaSendoffNpc = null;
                  s.raanaSendoffDest = null;
                  s.menus = 0;
                  s.c_npc = undefined;
                  s.activenpc = undefined;
                  s.activeslot = undefined;
                });
              });
            } else {
              text(' ');
              t.sendProfiles = setup.raanaChildSendoffProfiles(t.sendNpc);
              text(' ');
              t.sendEligibleCount = 0;
              text(' ');
              for (t.sendProfile of values(t.sendProfiles)) {
                if (t.sendProfile.eligible === true && setup.raanaWarCanSendChild(t.sendProfile.id) === true) {
                  t.sendEligibleCount += 1;
                }
              }
              el('div', { style: 'margin-top:10px; line-height:1.7; font-size:20px;' }, () => {
                html('<strong>Child:</strong> ');
                show(t.sendNpc.girlname, '_sendNpc.girlname');
                html(
                  '<br><strong>Evaluation:</strong>' +
                    " each statistic uses the higher of the child's inherited background value and current trained value.<br>" +
                    '<br> A destination is available when at least one required statistic is 100 or higher.<br>' +
                    ' The reward is based on the average of the required statistics.<br><br><strong>' +
                    'Reward scale:</strong>' +
                    ' below 60 = no reward; 60 = 350 standfill; 80 = 500; 100 = 750 + $20/day; 115 = 1,000 + $30/day; 130 = 1,500 + $50/day. ',
                );
              });
              html('<br>');
              if (s.raanaSendoffDest === undefined || s.raanaSendoffDest === null || s.raanaSendoffDest === '') {
                html('<div class="signvendor" style="margin-top:12px;">DESTINATIONS</div>');
                if (t.sendEligibleCount <= 0) {
                  html(
                    '<div style="margin-top:10px; font-size:18px;">' +
                      'No destination currently meets the minimum requirement. All destinations are shown below.</div>',
                  );
                }
                el('div', { style: 'width:980px; margin:18px auto 0 auto;' }, () => {
                  for (t.sendProfile of values(t.sendProfiles)) {
                    el(
                      'div',
                      {
                        style:
                          'display:flex; align-items:center; justify-content:center; gap:24px; margin:0 auto 18px auto;',
                      },
                      () => {
                        el('div', { style: 'width:470px; text-align:right; line-height:1.5; font-size:19px;' }, () => {
                          text('average ');
                          print(t.sendProfile.averageText);
                          text('; standfill +');
                          print(t.sendProfile.reward);
                          text('; income +$');
                          print(t.sendProfile.income);
                          text('/day');
                        });
                        el('div', { style: 'width:280px; text-align:left;' }, () => {
                          t.sendId = t.sendProfile.id;
                          t.sendLabel = t.sendProfile.label;
                          if (
                            t.sendProfile.eligible === true &&
                            setup.raanaWarCanSendChild(t.sendProfile.id) === true
                          ) {
                            text(' ');
                            capture(['sendId _sendLabel'], () => {
                              el('span', { class: 'ulvendor' }, () => {
                                action(
                                  () => show(t.sendLabel),
                                  () => {
                                    s.raanaSendoffDest = t.sendId;
                                    goto('RaanaChildFactionSendoff');
                                  },
                                );
                              });
                            });
                            text(' ');
                          } else if (t.sendProfile.eligible === true) {
                            el('p', { class: 'usedpass', style: 'margin:0;' }, () => {
                              print(t.sendLabel);
                              text(' (at war)');
                            });
                          } else {
                            el('p', { class: 'usedpass', style: 'margin:0;' }, () => {
                              print(t.sendLabel);
                            });
                          }
                        });
                      },
                    );
                  }
                });
                el('div', { style: 'margin-top:24px;', class: 'ulvendor center' }, () => {
                  link('Cancel', 'SMenu2', () => {
                    s.raanaSendoffNpc = null;
                    s.raanaSendoffDest = null;
                    s.menus = 0;
                    s.c_npc = undefined;
                    s.activenpc = undefined;
                    s.activeslot = undefined;
                  });
                });
              } else {
                text(' ');
                t.sendChosen = setup.raanaChildSendoffProfile(t.sendNpc, s.raanaSendoffDest);
                text(' ');
                if (
                  t.sendChosen === null ||
                  t.sendChosen.eligible !== true ||
                  setup.raanaWarCanSendChild(s.raanaSendoffDest) !== true
                ) {
                  html(
                    '<div style="margin-top:18px; font-size:20px;">This destination is not available.</div><br><br>',
                  );
                  el('div', { class: 'ulvendor center' }, () => {
                    link('Back', 'RaanaChildFactionSendoff', () => {
                      s.raanaSendoffDest = null;
                    });
                  });
                } else {
                  html('<div class="signvendor" style="margin-top:12px;">CONFIRM PERMANENT SEND-OFF</div>');
                  el('div', { style: 'margin-top:22px; line-height:1.8; font-size:20px;' }, () => {
                    html('<strong>Destination:</strong> ');
                    show(t.sendChosen.label, '_sendChosen.label');
                    html('<br><strong>Required profile:</strong> ');
                    show(t.sendChosen.profileLabel, '_sendChosen.profileLabel');
                    html(
                      '<br><strong>Evaluation:</strong> inherited/current per statistic, highest value used<br><strong>' +
                        'Exceptional stats outside profile:</strong> ',
                    );
                    show(t.sendChosen.exceptionalCount, '_sendChosen.exceptionalCount');
                    text(' (average +');
                    show(t.sendChosen.exceptionalBonus, '_sendChosen.exceptionalBonus');
                    html(')<br><strong>Average:</strong> ');
                    show(t.sendChosen.averageText, '_sendChosen.averageText');
                    html('<br><strong>Standfill reward:</strong> +');
                    show(t.sendChosen.reward, '_sendChosen.reward');
                    html('<br><strong>Permanent offspring income:</strong> +$');
                    show(t.sendChosen.income, '_sendChosen.income');
                    html('/day<br><strong>Loyalty / faction effect:</strong> ');
                    print(setup.raanaChildSendoffDiplomacyPreview(t.sendChosen.id, t.sendChosen.average, t.sendNpc));
                    html('<br><br> This permanently removes ');
                    show(t.sendNpc.girlname, '_sendNpc.girlname');
                    text(' from the household and from normal NPC play. No individual record is retained. ');
                  });
                  html('<br><br>');
                  el('div', { class: 'ulvendor center' }, () => {
                    action('Confirm send-off', () => {
                      t.sendResult = setup.raanaApplyChildSendoff(t.sendNpc, s.raanaSendoffDest);
                      s.raanaSendoffName = t.sendNpc.girlname;
                      s.raanaSendoffLabel = t.sendResult.label;
                      s.raanaSendoffAverage = t.sendResult.averageText;
                      s.raanaSendoffReward = t.sendResult.reward;
                      s.raanaSendoffIncome = t.sendResult.income;
                      s.raanaSendoffLoyaltyText = t.sendResult.loyaltyText;
                      s.raanaSendoffDone = true;
                      t.npc = t.sendNpc;
                      t.clearslot = t.npc.actnpc;
                      t.clearslot += 1;
                      t.donateevent = true;
                      t.deathevent = true;
                      include('ClearSlot');
                      delete t.deathevent;
                      delete t.donateevent;
                      delete s.activenpc;
                      delete s.activeslot;
                      delete s.c_npc;
                      s.menus = 0;
                      goto('RaanaChildFactionSendoff');
                    });
                  });
                  html('<br><br>');
                  el('div', { class: 'ulvendor center' }, () => {
                    link('Back', 'RaanaChildFactionSendoff', () => {
                      s.raanaSendoffDest = null;
                    });
                  });
                }
              }
            }
          },
        );
      },
    );
    text(' ');
  } else {
    text(' ');
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        link('Return', 'Nursery');
      });
    });
    text(' ');
  }
}
