// Migrated from Twine passage "RaanaExpandedHelpKatanaV1677" (tags: nobr gray).
import { action, html, popup } from '../../api';

export const meta = { name: 'RaanaExpandedHelpKatanaV1677', tags: ['nobr', 'gray'] };

export default function p_RaanaExpandedHelpKatanaV1677() {
  html(
    '<center> - DUAL POWER KATANA - </center><br><br><br>' +
      'Adds the Dual Power Katana, its equipment and combat rules, and the Nitōjutsu fighting tradition. Only eligible characters can make proper use of the weapon. Nitōjutsu development also requires Child Development to be enabled; the two toggles are separate.<br>' +
      '<br><strong>Reversible with confirmation:</strong>' +
      ' Unequip all Dual Power Katanas first. Inventory and earned mastery remain, but weapons cannot be equipped while OFF. Ongoing Nitōjutsu blade continuity is permanently interrupted after confirmation. Scripted enemies are unaffected.<br>' +
      '<br><strong>SPOILER WARNING:</strong>' +
      ' The optional details below reveal additional mechanics, unlocks or story content.<br><br>',
  );
  action('Reveal details (spoilers)', () => {
    popup('RaanaHouseWarsHelpSpoilersKatanaV1685');
  });
}
