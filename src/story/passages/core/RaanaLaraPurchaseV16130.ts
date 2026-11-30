// Migrated from Twine passage "RaanaLaraPurchaseV16130" (tags: nobr gray).
import { StateApi, action, el, html, image, replace, s, setup, t } from '../../api';

export const meta = { name: 'RaanaLaraPurchaseV16130', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraPurchaseV16130() {
  if (setup.raanaLaraPurchasePendingV16130(StateApi.variables)) {
    t.raanaLaraBuyNpc131 = Object.values(StateApi.variables.npc || {}).find(function (n) {
      // @ts-ignore -- original content bug: Property 'raanaFirstTitan' does not exist on type '{}'.
      return n && n.raanaFirstTitan === true;
    });
    el(
      'div',
      { id: 'raana-lara-purchase-v16131', style: 'border:1px solid #8f5a4a; padding:12px 16px; margin:10px 0 18px 0;' },
      () => {
        el('div', { style: 'display:flex; align-items:flex-start; gap:16px;' }, () => {
          el('div', { style: 'flex:0 0 96px;' }, () => {
            image(setup.raanaLaraPortraitV1691(s.imgpath + 'AvGen/edu_goodsmall.png', t.raanaLaraBuyNpc131));
          });
          html(
            '<div style="flex:1; min-width:0;"> <strong>Lara:</strong> <em>' +
              "Hey, Master. I was in Whitehaven the other day and happened to walk past Devious Tools. They've got all sorts of interesting things in there, but there was one particular item I just couldn't take my eyes off. I've been thinking about it ever since.</em>" +
              '<br><br> She gives you a playful smile.<br><br> <strong>Lara:</strong> <em>' +
              "It's a little expensive, though. A thousand. Would you mind giving me the money? And before you ask what it is... I'm not gonna tell you. That one's for me, for when you're out and busy.</em>" +
              ' </div>',
          );
          el('div', { style: 'flex:0 0 180px; text-align:right;' }, () => {
            if (s.cash >= 1000) {
              el(
                'div',
                { style: 'border:1px solid #8f5a4a; padding:8px 14px; margin-bottom:12px; text-align:center;' },
                () => {
                  action('GIVE HER $1,000', () => {
                    t.raanaPurchaseResult131 = setup.raanaLaraPurchaseResolveV16130(StateApi.variables, true);
                    if (t.raanaPurchaseResult131 === 'paid') {
                      replace('#raana-lara-purchase-v16131', () => {
                        html('<strong>Cash (-1,000)</strong>');
                      });
                    }
                  });
                },
              );
            } else {
              html(
                '<div class="usedpass" style="border:1px solid #8f5a4a; padding:8px 14px; margin-bottom:12px; text-align:center;">' +
                  'GIVE HER $1,000</div>',
              );
            }
            el('div', { style: 'border:1px solid #8f5a4a; padding:8px 14px; text-align:center;' }, () => {
              action('REFUSE', () => {
                t.raanaPurchaseResult131 = setup.raanaLaraPurchaseResolveV16130(StateApi.variables, false);
                if (t.raanaPurchaseResult131 !== '') {
                  replace('#raana-lara-purchase-v16131', () => {
                    if (t.raanaPurchaseResult131 === 'likesadist') {
                      html('<strong>Corruption (-10)</strong>');
                    } else {
                      html('<strong>Affection (-10)</strong>');
                    }
                  });
                }
              });
            });
          });
        });
      },
    );
    html('<br>');
  }
}
