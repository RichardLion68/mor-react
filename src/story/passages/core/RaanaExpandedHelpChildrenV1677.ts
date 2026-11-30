// Migrated from Twine passage "RaanaExpandedHelpChildrenV1677" (tags: nobr gray).
import { action, html, popup } from '../../api';

export const meta = { name: 'RaanaExpandedHelpChildrenV1677', tags: ['nobr', 'gray'] };

export default function p_RaanaExpandedHelpChildrenV1677() {
  html(
    '<center> - CHILDREN &amp; GENETICS - </center><br><br><br>' +
      'Extend the family system with parental stat inheritance, individual genetic potential, expanded childhood training, traits and later specializations. Adult Household NPCs can have children with each other, not just with the MC. Children may later be sent to eligible Houses or factions. The ordinary vanilla Nursery is still available when this option is OFF. The Household Classroom is a separate addition, not controlled by this switch.<br>' +
      '<br><strong>IMPORTANT - Permanent activation:</strong>' +
      ' Once enabled in this save, this feature cannot be turned OFF.<br><br><strong>' +
      'SPOILER WARNING:</strong>' +
      ' The optional details below reveal additional mechanics, unlocks or story content.<br><br>',
  );
  action('Reveal details (spoilers)', () => {
    popup('RaanaHouseWarsHelpSpoilersChildrenV1685');
  });
}
