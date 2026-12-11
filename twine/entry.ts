// Entry point of the SugarCube/Twine build of the Spy Network + Spymaster (see tools/build-twine.mjs and docs/twine-package.md).
// Everything below is compiled into ONE script that the installer adds to the game's Story JavaScript. It defines
//   - the <<spyui "Name">> macro, which draws a Spy Network screen or a piece of another screen, and
//   - window.SpyUI, the few functions the patched passages call (daily tick, wages, ambush setup).
/* eslint-disable @typescript-eslint/no-explicit-any */
import { renderInto, s } from './shim/api';
import p_SpyNetwork from '../src/story/passages/spy/SpyNetwork';
import p_SpyOp from '../src/story/passages/spy/SpyOp';
import p_SpyChiefTalk from '../src/story/passages/spy/SpyChiefTalk';
import { spyTalkLink } from '../src/story/lib/spy-talk';
import { spyderBackground, spyderHopes } from '../src/story/lib/spy-history';
import p_SpyCargoOutcome from '../src/story/passages/spy/SpyCargoOutcome';
import p_SpyTexts from '../src/story/passages/spy/SpyTexts';
import p_SpyderHunt from '../src/story/passages/spy/SpyderHunt';
import p_SpyderOutcome from '../src/story/passages/spy/SpyderOutcome';
import p_Spyder from '../src/story/passages/npcs/Spyder';
import {
  spyAmbushIntro,
  spyClassArrows,
  spyClassPage2,
  spyClassText,
  spyEcoHeader,
  spyEcoPage2,
  spyHomeNews,
  spyJournalEntries,
  spyReportBlock,
  spyTitleRow,
} from '../src/story/lib/spy-hooks';
import { spyDaily, spyWagesPerDay } from '../src/story/lib/spy';
import { setupHuntEnemies } from '../src/story/lib/spy-spyder';

declare const Macro: any;

const parts: Record<string, () => void> = {
  // whole screens (each is a passage of the same name)
  SpyNetwork: p_SpyNetwork,
  SpyOp: p_SpyOp,
  SpyChiefTalk: p_SpyChiefTalk,
  SpyCargoOutcome: p_SpyCargoOutcome,
  SpyTexts: p_SpyTexts,
  SpyderHunt: p_SpyderHunt,
  SpyderOutcome: p_SpyderOutcome,
  Spyder: p_Spyder,
  // pieces of the game's own screens
  EcoHeader: spyEcoHeader,
  EcoPage2: spyEcoPage2,
  HomeNews: spyHomeNews,
  ReportBlock: spyReportBlock,
  JournalEntries: spyJournalEntries,
  TitleRow: spyTitleRow,
  TalkLink: spyTalkLink,
  SpyderBackground: spyderBackground,
  SpyderHopes: spyderHopes,
  ClassArrows: spyClassArrows,
  ClassPage2: spyClassPage2,
  ClassText: spyClassText,
  AmbushIntro: () => {
    spyAmbushIntro();
  },
};

Macro.add('spyui', {
  handler() {
    const name = String(this.args[0]);
    const fn = parts[name];
    if (!fn) throw new Error(`<<spyui>>: unknown part "${name}"`);
    renderInto(this.output, fn);
  },
});

(window as any).SpyUI = {
  daily: spyDaily, // once a day (WeatherTimeEffect2)
  wages: spyWagesPerDay, // dollars per day (Economy2)
  huntEnemies: setupHuntEnemies, // the Spyder's counter-ambush (RaanaTravelAmbushEn)
  hunting: () => s.spynet?.arcs?.spyder?.hunting === true, // the combat now starting is the Spyder's trap
  ours: () => s.spynet?.arcs?.spyder?.hunting === true || s.spynet?.intercepting === true, // ... or a cargo ambush of ours
};
