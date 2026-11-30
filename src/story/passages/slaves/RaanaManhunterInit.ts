// Migrated from Twine passage "RaanaManhunterInit" (tags: nobr gray).
import { s, setup, text } from '../../api';

export const meta = { name: 'RaanaManhunterInit', tags: ['nobr', 'gray'] };

export default function p_RaanaManhunterInit() {
  text('  ');
  if (s.manout === undefined) {
    text(' ');
    s.manout = {
      land: 0,
      built: 0,
      dorm: 0,
      walls: -1,
      cells: 0,
      leaderroom: 0,
      leaderevents: 1,
      dormfloorcrawlers: 0,
      dormrelations: 0,
      dormcrawlerday: -1,
      lastdormcrawler: null,
      capturesearch: 1,
      infirmary: 0,
      nursetendstim: 1,
      nurseday: -1,
      lastnurse: null,
      damageday: -1,
      lastdamage: null,
      takensl: 0,
      trainingday: -1,
      lasttraining: null,
      leadereventday: -1,
      lastleaderevent: null,
      captureday: -1,
      lastcapture: null,
      raidday: -1,
      lastraid: null,
      cellbeds: [0, 0, 0, 0, 0, 0],
      dormfurn: { beds: 0, sofa: 0, luxsofa: 0, chair: 0, shelf: 0 },
      leaderfurn: { bed: 0, sofa: 0, luxsofa: 0, chair: 0, shelf: 0 },
      taken: {
        slot1: { state: 0, bed2: { state: 0 } },
        slot2: { state: 0, bed2: { state: 0 } },
        slot3: { state: 0, bed2: { state: 0 } },
        slot4: { state: 0, bed2: { state: 0 } },
        slot5: { state: 0, bed2: { state: 0 } },
        slot6: { state: 0, bed2: { state: 0 } },
      },
    };
    text(' ');
  }
  text(' ');
  if (s.manout.land === undefined) {
    s.manout.land = 0;
  }
  text(' ');
  if (s.manout.built === undefined) {
    s.manout.built = 0;
  }
  text(' ');
  if (s.manout.dorm === undefined) {
    s.manout.dorm = 0;
  }
  text(' ');
  if (s.manout.walls === undefined) {
    s.manout.walls = -1;
  }
  text(' ');
  if (s.manout.cells === undefined) {
    s.manout.cells = 0;
  }
  text(' ');
  if (s.manout.leaderroom === undefined) {
    s.manout.leaderroom = 0;
  }
  text(' ');
  if (s.manout.leaderevents === undefined) {
    s.manout.leaderevents = 1;
  }
  text('  ');
  if (s.manout.dormfloorcrawlers === undefined) {
    s.manout.dormfloorcrawlers = 0;
  }
  text(' ');
  if (s.manout.dormrelations === undefined) {
    s.manout.dormrelations = 0;
  }
  text(' ');
  if (s.manout.dormcrawlerday === undefined) {
    s.manout.dormcrawlerday = -1;
  }
  text(' ');
  if (s.manout.lastdormcrawler === undefined) {
    s.manout.lastdormcrawler = null;
  }
  text(' ');
  if (s.manout.capturesearch === undefined) {
    s.manout.capturesearch = 1;
  }
  text(' ');
  if (s.manout.infirmary === undefined) {
    s.manout.infirmary = 0;
  }
  text(' ');
  if (s.manout.nursetendstim === undefined) {
    s.manout.nursetendstim = 1;
  }
  text(' ');
  if (s.manout.nurseday === undefined) {
    s.manout.nurseday = -1;
  }
  text(' ');
  if (s.manout.lastnurse === undefined) {
    s.manout.lastnurse = null;
  }
  text(' ');
  if (s.manout.damageday === undefined) {
    s.manout.damageday = -1;
  }
  text(' ');
  if (s.manout.lastdamage === undefined) {
    s.manout.lastdamage = null;
  }
  text(' ');
  if (s.manout.takensl === undefined) {
    s.manout.takensl = 0;
  }
  text(' ');
  if (s.manout.trainingday === undefined) {
    s.manout.trainingday = -1;
  }
  text(' ');
  if (s.manout.lasttraining === undefined) {
    s.manout.lasttraining = null;
  }
  text(' ');
  if (s.manout.leadereventday === undefined) {
    s.manout.leadereventday = -1;
  }
  text(' ');
  if (s.manout.lastleaderevent === undefined) {
    s.manout.lastleaderevent = null;
  }
  text(' ');
  if (s.manout.captureday === undefined) {
    s.manout.captureday = -1;
  }
  text(' ');
  if (s.manout.lastcapture === undefined) {
    s.manout.lastcapture = null;
  }
  text(' ');
  if (s.manout.raidday === undefined) {
    s.manout.raidday = -1;
  }
  text(' ');
  if (s.manout.lastraid === undefined) {
    s.manout.lastraid = null;
  }
  text(' ');
  if (s.manout.cellbeds === undefined) {
    s.manout.cellbeds = [0, 0, 0, 0, 0, 0];
  }
  text(' ');
  if (s.manout.dormfurn === undefined) {
    s.manout.dormfurn = { beds: 0, sofa: 0, luxsofa: 0, chair: 0, shelf: 0 };
  }
  text(' ');
  if (s.manout.dormfurn.luxsofa === undefined) {
    s.manout.dormfurn.luxsofa = 0;
  }
  text(' ');
  if (s.manout.leaderfurn === undefined) {
    s.manout.leaderfurn = { bed: 0, sofa: 0, luxsofa: 0, chair: 0, shelf: 0 };
  }
  text(' ');
  if (s.manout.leaderfurn.luxsofa === undefined) {
    s.manout.leaderfurn.luxsofa = 0;
  }
  text(' ');
  if (s.manout.taken === undefined) {
    s.manout.taken = {
      slot1: { state: 0, bed2: { state: 0 } },
      slot2: { state: 0, bed2: { state: 0 } },
      slot3: { state: 0, bed2: { state: 0 } },
      slot4: { state: 0, bed2: { state: 0 } },
      slot5: { state: 0, bed2: { state: 0 } },
      slot6: { state: 0, bed2: { state: 0 } },
    };
  }
  text(' ');
  if (setup.raanaManhunterSyncSlots !== undefined) {
    setup.raanaManhunterSyncSlots();
  }
  text(' ');
  if (setup.raanaManhunterNormalizeCells !== undefined) {
    setup.raanaManhunterNormalizeCells();
  }
  text(' ');
}
