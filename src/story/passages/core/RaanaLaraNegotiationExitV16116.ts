// Migrated from Twine passage "RaanaLaraNegotiationExitV16116" (tags: nobr gray).
import { link, s, setup } from '../../api';

export const meta = { name: 'RaanaLaraNegotiationExitV16116', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraNegotiationExitV16116() {
  if (!setup.raanaLaraNegotiatingV16102()) {
    link('Continue', 'Maps', () => {
      s.break = true;
      s.music = 13;
      s.wopos = 115;
    });
  }
}
