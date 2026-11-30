// Migrated from Twine passage "RaanaLaraContinueV16102" (tags: nobr gray).
import { link, s, setup } from '../../api';

export const meta = { name: 'RaanaLaraContinueV16102', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraContinueV16102() {
  if (
    s.action === 99 &&
    setup.raanaLaraQuestViewV1696() !== '' &&
    (setup.raanaLaraNegotiatingV16102() || s.action2 === true)
  ) {
    link('Continue', 'RaanaLaraNegotiationV16116');
  } else {
    link('Continue', 'Maps', () => {
      s.break = true;
      s.music = 13;
      s.wopos = 115;
    });
  }
}
