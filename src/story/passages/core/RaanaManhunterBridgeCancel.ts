// Migrated from Twine passage "RaanaManhunterBridgeCancel" (tags: nobr gray).
import { goto, include, text } from '../../api';

export const meta = { name: 'RaanaManhunterBridgeCancel', tags: ['nobr', 'gray'] };

export default function p_RaanaManhunterBridgeCancel() {
  text(' ');
  include('RaanaManhunterBridgeRestore');
  text(' ');
  goto('ManhunterPrisons');
  text(' ');
}
