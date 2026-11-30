// Migrated from Twine passage "RaanaExpandedHelpWarsV1677" (tags: nobr gray).
import { action, html, popup } from '../../api';

export const meta = { name: 'RaanaExpandedHelpWarsV1677', tags: ['nobr', 'gray'] };

export default function p_RaanaExpandedHelpWarsV1677() {
  html(
    '<center> - HOUSE WARS - </center><br><br><br>' +
      'Enables armed conflicts between Houses, with diplomatic choices including declarations of war and peace, daily war updates and associated battles. You can take part in the struggle for influence and control. General House Politics, faction income and other political systems are separate additions and do not all switch OFF with this option.<br>' +
      '<br><strong>Reversible:</strong>' +
      ' You can turn this feature ON or OFF later. Existing progress is not rolled back.<br><br><strong>' +
      'SPOILER WARNING:</strong>' +
      ' The optional details below reveal additional mechanics, unlocks or story content.<br><br>',
  );
  action('Reveal details (spoilers)', () => {
    popup('RaanaHouseWarsHelpSpoilersWarsV1685');
  });
}
