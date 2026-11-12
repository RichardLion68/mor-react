// Migrated from Twine passage "Demand" (tags: nobr).
import { t, text } from '../../api';

export const meta = { name: 'Demand', tags: ['nobr'] };

export default function p_Demand() {
  if (t.cap2 <= 150) {
    text(' Extreme (x1.5)! ');
  } else if (t.cap2 <= 1500) {
    text(' Very High (x1.3). ');
  } else if (t.cap2 <= 4999) {
    text(' High (x1.2). ');
  } else if (t.cap2 <= 14999) {
    text(' Normal. ');
  } else if (t.cap2 <= 24999) {
    text(' Low (x0.7). ');
  } else if (t.cap2 <= 49999) {
    text(' Very low (x0.6). ');
  } else {
    text(' Unwanted (x0.45). ');
  }
}
