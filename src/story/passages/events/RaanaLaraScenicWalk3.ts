// Migrated from Twine passage "RaanaLaraScenicWalk3".
import { el, html, link, s } from '../../api';

export const meta = { name: 'RaanaLaraScenicWalk3', tags: [] };

export default function p_RaanaLaraScenicWalk3() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el(
        'div',
        { style: 'display:grid;grid-template-columns:658px 658px;gap:24px;width:1340px;height:765px;margin:0 auto;' },
        () => {
          el(
            'div',
            {
              style:
                'box-sizing:border-box;min-width:0;min-height:0;padding:12px 10px;overflow-y:auto;font-size:14.7px;',
            },
            () => {
              html(
                '<div class="headsign">A SCENIC DETOUR</div><div style="line-height:1.55;white-space:normal;">' +
                  'Then she stops measuring herself. Lara opens her throat and drives down until her lips are forced wide around the thickest part of your shaft, nose pressed to you, eyes watering, a broken gag caught in her chest. She holds it. Swallows around you. Pulls back just far enough to breathe, then takes you to the root again, deeper than before, spit pouring from the corners of her mouth. The alley disappears. There is only the heat of her throat and the way it clenches every time she forces you further in.<br>' +
                  '<br>' +
                  'You are already past the point of holding back. When it hits, your hand finds the back of her head and you push. Lara makes a choked sound and does not fight you. You hold her there, buried in her throat, and cum hard, pulse after pulse emptying straight down her gullet. She swallows because she has no other choice, throat working around you, tears on her cheeks, hands braced on your thighs. You keep her down until the last of it is gone. Only then do you let her up. She comes off your cock with a wet gasp, a strand of spit and cum hanging from her lip, and looks up at you, wrecked and still kneeling, mouth open, waiting.</div>' +
                  '<br><br>',
              );
              link('Continue', 'EventEngine', () => {
                s.action = 1;
                s.justexp = 0;
                s.returned = 1;
                s.walk = 1;
                s.inside = false;
                s.city = true;
              });
            },
          );
          html(
            '<div style="box-sizing:border-box;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;">' +
              '<img src="Mods/HouseWars/AvA/blowev3.png" style="display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;">' +
              '</div>',
          );
        },
      );
    });
  });
}
