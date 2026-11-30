// Migrated from Twine passage "RaanaGarrisonInfirmary" (tags: nobr gray).
import { action, capture, el, goto, html, link, print, s, setup, t, text, values } from '../../api';

export const meta = { name: 'RaanaGarrisonInfirmary', tags: ['nobr', 'gray'] };

export default function p_RaanaGarrisonInfirmary() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-garrison-layout-v1673' }, () => {
        el('div', { class: 'raana-garrison-left-v1673' }, () => {
          el('div', { class: 'raana-garrison-body-v1674' }, () => {
            html('<center><h3>- GARRISON INFIRMARY -</h3></center><hr>');
            if (setup.raanaGarrisonInfirmaryBuiltV1648() !== true) {
              html(' The infirmary has not been constructed.<br><br>');
              link('Return to Garrison', 'RaanaGarrison');
              text(' ');
            } else {
              html(
                '<div class="raana-garrison-scene-v1674">' +
                  'Clean linen hangs near the window and the shelves smell of medicinal spirits. The room is quiet save for the occasional cough and the rustle of a nurse crossing the floor.</div>' +
                  '<br><br><strong>Assigned medics:</strong><br>',
              );
              t.raanaDoctors = setup.raanaGarrisonInfirmaryStaffV1648();
              if (t.raanaDoctors.length === 0) {
                html('None assigned.<br>');
              }
              text(' ');
              for (t.doctor of values(t.raanaDoctors)) {
                text(' ');
                capture(['doctor'], () => {
                  text(' ');
                  print(t.doctor.name);
                  text(' — Medicine ');
                  print(t.doctor.med);
                  html('<br> Mode: ');
                  if (t.doctor.mode === 'own') {
                    html('<span class="green">Heal Household</span> ');
                    action('Treat outsiders', () => {
                      setup.raanaGarrisonInfirmarySetModeV1648(t.doctor.id, 'external');
                      goto('RaanaGarrisonInfirmary');
                    });
                    text(' ');
                  } else {
                    html('<span class="green">Treat outsiders</span> ');
                    action('Heal Household', () => {
                      setup.raanaGarrisonInfirmarySetModeV1648(t.doctor.id, 'own');
                      goto('RaanaGarrisonInfirmary');
                    });
                  }
                  html('<br>');
                  if (t.doctor.mode === 'own') {
                    text('Treats up to ');
                    print(t.doctor.patients);
                    text(' patients each day. ');
                  } else {
                    text('Daily income: $');
                    print(t.doctor.income);
                    text('.');
                  }
                  text(' ');
                  action('Remove medic', () => {
                    setup.raanaGarrisonInfirmaryUnassignV1648(t.doctor.id);
                    goto('RaanaGarrisonInfirmary');
                  });
                  html('<br><br>');
                });
              }
              text(' ');
              if (t.raanaDoctors.length < 2) {
                text(' ');
                action('Assign medic', () => {
                  s.raanaInfirmarySelectPage = 0;
                  goto('RaanaGarrisonInfirmaryChoose');
                });
                html('<br><br>');
              }
              html(' <strong>Outside practice income:</strong> $');
              print(setup.raanaGarrisonInfirmaryIncomeV1648());
              html('<br><br><hr><strong>Medicinal supplies:</strong><br><strong>Tendstim</strong> — ');
              if (setup.raanaGarrisonInfirmaryUseV1648('tendstim')) {
                html('<span class="green">ON</span> ');
                action('Turn OFF', () => {
                  setup.raanaGarrisonInfirmaryToggleV1648('tendstim');
                  goto('RaanaGarrisonInfirmary');
                });
                text(' ');
              } else {
                html('<span class="opac">OFF</span> ');
                action('Turn ON', () => {
                  setup.raanaGarrisonInfirmaryToggleV1648('tendstim');
                  goto('RaanaGarrisonInfirmary');
                });
              }
              html('<br> Store: ');
              print(setup.raanaGarrisonInfirmaryStockV1648('tendstim'));
              text(' / Inventory: ');
              print(setup.raanaGarrisonInfirmaryInventoryV1648('tendstim'));
              html('<br>');
              if (setup.raanaGarrisonInfirmaryInventoryV1648('tendstim') >= 1) {
                text(' ');
                action('Deposit 1', () => {
                  setup.raanaGarrisonInfirmaryTransferV1648('tendstim', 1, 'deposit');
                  goto('RaanaGarrisonInfirmary');
                });
                text(' ');
                if (setup.raanaGarrisonInfirmaryInventoryV1648('tendstim') >= 10) {
                  action('Deposit 10', () => {
                    setup.raanaGarrisonInfirmaryTransferV1648('tendstim', 10, 'deposit');
                    goto('RaanaGarrisonInfirmary');
                  });
                }
                text(' ');
                action('Deposit all', () => {
                  setup.raanaGarrisonInfirmaryTransferV1648('tendstim', 'all', 'deposit');
                  goto('RaanaGarrisonInfirmary');
                });
              }
              text(' ');
              if (setup.raanaGarrisonInfirmaryStockV1648('tendstim') >= 1) {
                text(' ');
                action('Withdraw 1', () => {
                  setup.raanaGarrisonInfirmaryTransferV1648('tendstim', 1, 'withdraw');
                  goto('RaanaGarrisonInfirmary');
                });
                text(' ');
                action('Withdraw all', () => {
                  setup.raanaGarrisonInfirmaryTransferV1648('tendstim', 'all', 'withdraw');
                  goto('RaanaGarrisonInfirmary');
                });
              }
              html('<br><br><strong>Healing Ointment</strong> — ');
              if (setup.raanaGarrisonInfirmaryUseV1648('ointment')) {
                html('<span class="green">ON</span> ');
                action('Turn OFF', () => {
                  setup.raanaGarrisonInfirmaryToggleV1648('ointment');
                  goto('RaanaGarrisonInfirmary');
                });
                text(' ');
              } else {
                html('<span class="opac">OFF</span> ');
                action('Turn ON', () => {
                  setup.raanaGarrisonInfirmaryToggleV1648('ointment');
                  goto('RaanaGarrisonInfirmary');
                });
              }
              html('<br> Store: ');
              print(setup.raanaGarrisonInfirmaryStockV1648('ointment'));
              text(' / Inventory: ');
              print(setup.raanaGarrisonInfirmaryInventoryV1648('ointment'));
              html('<br>');
              if (setup.raanaGarrisonInfirmaryInventoryV1648('ointment') >= 1) {
                text(' ');
                action('Deposit 1', () => {
                  setup.raanaGarrisonInfirmaryTransferV1648('ointment', 1, 'deposit');
                  goto('RaanaGarrisonInfirmary');
                });
                text(' ');
                if (setup.raanaGarrisonInfirmaryInventoryV1648('ointment') >= 10) {
                  action('Deposit 10', () => {
                    setup.raanaGarrisonInfirmaryTransferV1648('ointment', 10, 'deposit');
                    goto('RaanaGarrisonInfirmary');
                  });
                }
                text(' ');
                action('Deposit all', () => {
                  setup.raanaGarrisonInfirmaryTransferV1648('ointment', 'all', 'deposit');
                  goto('RaanaGarrisonInfirmary');
                });
              }
              text(' ');
              if (setup.raanaGarrisonInfirmaryStockV1648('ointment') >= 1) {
                text(' ');
                action('Withdraw 1', () => {
                  setup.raanaGarrisonInfirmaryTransferV1648('ointment', 1, 'withdraw');
                  goto('RaanaGarrisonInfirmary');
                });
                text(' ');
                action('Withdraw all', () => {
                  setup.raanaGarrisonInfirmaryTransferV1648('ointment', 'all', 'withdraw');
                  goto('RaanaGarrisonInfirmary');
                });
              }
              html('<br><br> The storeroom stays locked unless you authorize the use of supplies.<br><br>');
              if (s.raanaNeighbor.garrisonInfirmaryLastReportV1648 !== undefined) {
                html(' <strong>Last treatment day:</strong> ');
                print(s.raanaNeighbor.garrisonInfirmaryLastReportV1648.day);
                text(' — patients ');
                print(s.raanaNeighbor.garrisonInfirmaryLastReportV1648.patients);
                text(', Health restored ');
                print(s.raanaNeighbor.garrisonInfirmaryLastReportV1648.health);
                text(', Tendstims ');
                print(s.raanaNeighbor.garrisonInfirmaryLastReportV1648.tendstims);
                text(', Ointments ');
                print(s.raanaNeighbor.garrisonInfirmaryLastReportV1648.ointments);
                html('.<br><br>');
              }
              text(' ');
              link('Return to Garrison', 'RaanaGarrison');
              text(' ');
            }
          });
        });
        html('<div class="raana-garrison-right-v1673"><img src="Mods/HouseWars/titan/infirmary.png"></div>');
      });
    });
  });
}
