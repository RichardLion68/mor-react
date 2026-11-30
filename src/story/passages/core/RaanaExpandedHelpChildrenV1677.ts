// Migrated from Twine passage "RaanaExpandedHelpChildrenV1677" (tags: nobr gray).
import { action, html, popup } from '../../api';

export const meta = { name: 'RaanaExpandedHelpChildrenV1677', tags: ['nobr', 'gray'] };

export default function p_RaanaExpandedHelpChildrenV1677() {
  html(
    '<center> - GENETICS - </center><br><br><br>' +
      'Enable parental stat inheritance and individual genetic potential. NPC Pregnancy, Child Development, Dynastic Traits and Faction Send-off are independent switches on page 6. Stage Prodigy still requires genetic parent data. The ordinary Nursery and Classroom remain separate.<br>' +
      '<br><strong>Reversible with confirmation:</strong>' +
      ' Turning Genetics OFF permanently removes inherited potential and unapplied genetic bonuses. Current stats, earned traits and family records remain.<br>' +
      '<br><strong>SPOILER WARNING:</strong>' +
      ' The optional details below reveal additional mechanics, unlocks or story content.<br><br>',
  );
  action('Reveal details (spoilers)', () => {
    popup('RaanaHouseWarsHelpSpoilersChildrenV1685');
  });
}
