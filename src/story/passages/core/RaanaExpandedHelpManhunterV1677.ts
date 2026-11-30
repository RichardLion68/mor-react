// Migrated from Twine passage "RaanaExpandedHelpManhunterV1677" (tags: nobr gray).
import { action, html, popup } from '../../api';

export const meta = { name: 'RaanaExpandedHelpManhunterV1677', tags: ['nobr', 'gray'] };

export default function p_RaanaExpandedHelpManhunterV1677() {
  html(
    '<center> - MANHUNTER OUTPOST - </center><br><br><br>' +
      'Establish and manage a fortified outpost in Stokke Hills. The property adds dedicated personnel assignments, a leader, dormitory, prisoner facilities, an infirmary and upgrades. Staff, upkeep and defensive events become part of your estate management.<br>' +
      '<br><strong>Reversible with confirmation:</strong>' +
      ' Empty all dedicated NPC slots first. Disabling permanently removes property investments and assignments. No Household NPCs are deleted. Remaining captives are lost.<br>' +
      '<br><strong>SPOILER WARNING:</strong>' +
      ' The optional details below reveal additional mechanics, unlocks or story content.<br><br>',
  );
  action('Reveal details (spoilers)', () => {
    popup('RaanaHouseWarsHelpSpoilersManhunterV1685');
  });
}
