// Migrated from Twine passage "RaanaExpandedHelpUrbanWarningV1677" (tags: nobr gray).
import { action, html, popup } from '../../api';

export const meta = { name: 'RaanaExpandedHelpUrbanWarningV1677', tags: ['nobr', 'gray'] };

export default function p_RaanaExpandedHelpUrbanWarningV1677() {
  html(
    '<center> - URBAN TITANS - </center><br><br><br>' +
      'Adds a substantial Redhaven story arc with attacks, battles, exploration, important decisions and unique scripted characters. Some consequences persist after the fighting ends. Enabling this option does not immediately start the events; the story unfolds through in-game conditions. The next page reveals characters and story structure.<br>' +
      '<br><strong>IMPORTANT - Permanent activation:</strong>' +
      ' Once enabled in this save, this feature cannot be turned OFF.<br><br><strong>' +
      'SPOILER WARNING:</strong>' +
      ' The optional details below reveal additional mechanics, unlocks or story content.<br><br>',
  );
  action('Reveal details (spoilers)', () => {
    popup('RaanaExpandedUrbanDetailsV1677');
  });
}
