// Migrated from Twine passage "RaanaExpandedHelpAmbushV1677" (tags: nobr gray).
import { action, html, popup } from '../../api';

export const meta = { name: 'RaanaExpandedHelpAmbushV1677', tags: ['nobr', 'gray'] };

export default function p_RaanaExpandedHelpAmbushV1677() {
  html(
    '<center> - TRAVEL AMBUSH - </center><br><br><br>' +
      'Adds a chance of hostile encounters while moving between locations through dangerous wild areas. These are separate from scripted story ambushes, including the Urban Titans events. Switching OFF prevents new random travel ambushes but lets an encounter already underway finish.<br>' +
      '<br><strong>Reversible:</strong>' +
      ' You can turn this feature ON or OFF later. Existing progress is not rolled back.<br><br><strong>' +
      'SPOILER WARNING:</strong>' +
      ' The optional details below reveal additional mechanics, unlocks or story content.<br><br>',
  );
  action('Reveal details (spoilers)', () => {
    popup('RaanaHouseWarsHelpSpoilersAmbushV1685');
  });
}
