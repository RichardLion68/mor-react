// Migrated from Twine passage "Journal" (tags: nobr).
import { html, s, t } from '../../api';

export const meta = { name: 'Journal', tags: ['nobr'] };

export default function p_Journal() {
  if (t.mutejor === undefined) {
    s.missiontake = true;
  }
  html('<center> <div class="blink_me"> <strong>JOURNAL UPDATED!</strong> </div> </center>');
}
