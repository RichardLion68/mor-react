// Migrated from Twine passage "RaanaExpandedHelpMinesV1677" (tags: nobr gray).
import { action, html, popup } from '../../api';

export const meta = { name: 'RaanaExpandedHelpMinesV1677', tags: ['nobr', 'gray'] };

export default function p_RaanaExpandedHelpMinesV1677() {
  html(
    '<center> - MINE EXPANSIONS - </center><br><br><br>' +
      'Expands the Kahill and Silfren mines with resource transport, relocation when deposits are exhausted, gemstone handling and production changes. Includes additional guard and mine-security options. Switching this OFF restores the original daily production rules while retaining your existing mine property.<br>' +
      '<br><strong>Reversible:</strong>' +
      ' You can turn this feature ON or OFF later. Existing progress is not rolled back.<br><br><strong>' +
      'SPOILER WARNING:</strong>' +
      ' The optional details below reveal additional mechanics, unlocks or story content.<br><br>',
  );
  action('Reveal details (spoilers)', () => {
    popup('RaanaHouseWarsHelpSpoilersMinesV1685');
  });
}
