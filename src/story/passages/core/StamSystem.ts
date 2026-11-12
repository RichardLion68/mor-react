// Migrated from Twine passage "StamSystem".
import { $, StateApi, el, html, legacy } from '../../api';

export const meta = { name: 'StamSystem', tags: [] };

export default function p_StamSystem() {
  el('center', {}, () => {
    html(
      '<div class="tex6px"><br></div><div id="shorizontalhealthbarbkg" class="shzbarbkg">' +
        '<div id="shorizontalhealthbar" class="shzbar"></div></div>',
    );
    // Legacy SugarCube script kept as-is (modernise when convenient):
    legacy(() => {
      $(document).one(':passagerender', function (ev) {
        Stamina(
          StateApi.variables.stampoints,
          StateApi.variables.masterstamina,
          'shorizontalhealthbar',
          true,
          ev.content,
        );
      });
    });
  });
}
