// Migrated from Twine passage "RaanaExpandedHelpGarrisonV1677" (tags: nobr gray).
import { action, html, popup } from '../../api';

export const meta = { name: 'RaanaExpandedHelpGarrisonV1677', tags: ['nobr', 'gray'] };

export default function p_RaanaExpandedHelpGarrisonV1677() {
  html(
    '<center> - REDHAVEN GARRISON - </center><br><br><br>' +
      'Develop a new property linked to the Redhaven storyline, using members of your existing Household. Add dormitory space, a Training Yard with two independent instructor groups, an Infirmary with medics, stronger defences and a lighthouse. A Commander can also manage military, political and economic operations. Enabling this feature does not instantly unlock the property.<br>' +
      '<br><strong>Reversible with confirmation:</strong>' +
      ' Empty all dedicated NPC slots first. Disabling permanently removes property investments and assignments. No Household NPCs are deleted. Urban Titans story progress remains.<br>' +
      '<br><strong>SPOILER WARNING:</strong>' +
      ' The optional details below reveal additional mechanics, unlocks or story content.<br><br>',
  );
  action('Reveal details (spoilers)', () => {
    popup('RaanaHouseWarsHelpSpoilersGarrisonV1685');
  });
}
