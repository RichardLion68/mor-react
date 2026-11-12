// Migrated from Twine passage "HealthSystem".
import { $, StateApi, el, html, legacy } from '../../api';

export const meta = { name: 'HealthSystem', tags: [] };

export default function p_HealthSystem() {
  el('div', { class: 'padd20left' }, () => {
    el('center', {}, () => {
      html(
        '<div class="tex6px"><br></div><div id="horizontalhealthbarbkg" class="hzbarbkg">' +
          '<div id="horizontalhealthbar" class="hzbar"></div></div>',
      );
      // Legacy SugarCube script kept as-is (modernise when convenient):
      legacy(() => {
        $(document).one(':passagerender', function (ev) {
          Health(
            StateApi.variables.masterhealth,
            StateApi.variables.mastermaxhealth,
            'horizontalhealthbar',
            true,
            ev.content,
          );
        });
      });
    });
  });
}
