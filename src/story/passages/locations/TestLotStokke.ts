// Migrated from Twine passage "TestLotStokke" (tags: nobr gray).
import { el, html, include, link, s, setup, text } from '../../api';

export const meta = { name: 'TestLotStokke', tags: ['nobr', 'gray'] };

export default function p_TestLotStokke() {
  if (setup.raanaExpandedEnabledV1677('manhunter')) {
    text(' ');
    text(' ');
    include('RaanaManhunterInit');
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'raana-mh-panel' }, () => {
            html('<div class="headsign">STOKKE HILLS LOT</div>');
            el('div', { class: 'raana-mh-body' }, () => {
              if (s.manout.land === 0) {
                html(
                  ' <strong>Vacant lot.</strong><br><br>' +
                    ' A small plot on the dangerous streets of Stokke Hills. The location is unsuitable for ordinary commerce, but could support a fortified Manhunter outpost. <br>' +
                    '<br><strong>Price:</strong> $40,000. <br><br>',
                );
                if (s.cash >= 40000) {
                  el('div', { class: 'raana-mh-btn' }, () => {
                    link('Buy lot ($40,000)', 'TestLotStokke', () => {
                      s.cash -= 40000;
                      s.manout.land = 1;
                    });
                  });
                } else {
                  html('<div class="raana-mh-btn-disabled">Buy lot ($40,000)</div>');
                }
                text(' ');
              } else if (s.manout.built === 0) {
                html(
                  ' <strong>Owned lot.</strong><br><br>' +
                    ' The property is yours. A basic fortified outpost can be constructed here. The initial structure includes a four-person dormitory and one basement cell. <br>' +
                    '<br><strong>Construction:</strong> $100,000. <br><br>',
                );
                if (s.cash >= 100000) {
                  el('div', { class: 'raana-mh-btn' }, () => {
                    link('Construct outpost ($100,000)', 'ManhunterOutpost', () => {
                      s.cash -= 100000;
                      s.manout.built = 1;
                      s.manout.cells = 1;
                    });
                  });
                } else {
                  html('<div class="raana-mh-btn-disabled">Construct outpost ($100,000)</div>');
                }
                text(' ');
              }
              el('div', { class: 'raana-mh-btn' }, () => {
                link('Return', 'Stokke');
              });
            });
          });
          html('<div class="raana-mh-image-panel"></div>');
        });
      });
    });
    text(' ');
  }
}
