// Migrated from Twine passage "skillres" (tags: nobr).
import { t } from '../../api';

export const meta = { name: 'skillres', tags: ['nobr'] };

export default function p_skillres() {
  delete t.blacksmith;
  delete t.artisan;
  delete t.ranged;
  delete t.melee;
  delete t.tech;
  delete t.masterstamina;
  delete t.survival;
  delete t.charm;
  delete t.masterint;
  delete t.soon;
  delete t.beauty;
}
