// Migrated from Twine passage "Mcm" (tags: nobr).
import { t, text } from '../../api';

export const meta = { name: 'Mcm', tags: ['nobr'] };

export default function p_Mcm() {
  if (
    t.mcm === 'crossbow' ||
    t.mcm === 'rifle' ||
    t.mcm === 'pistol' ||
    t.mcm === 'revolver' ||
    t.mcm === 'r55' ||
    t.mcm === 'prifle' ||
    t.mcm === 'shotgun' ||
    t.mcm === 'shotgun' ||
    t.mcm === 'automaticrifle' ||
    t.mcm === 'rifle50' ||
    t.mcm === 'coil' ||
    t.mcm === 'plasma' ||
    t.mcm === 'gl' ||
    t.mcm === 'mingun' ||
    t.mcm === 'cybercannon' ||
    t.mcm === 'neme'
  ) {
    text(' ');
    delete t.mcmelee;
    text(' ');
  }
}
