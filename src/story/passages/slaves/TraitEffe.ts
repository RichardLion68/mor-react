// Migrated from Twine passage "TraitEffe" (tags: nobr).
import { t, text } from '../../api';

export const meta = { name: 'TraitEffe', tags: ['nobr'] };

export default function p_TraitEffe() {
  if (t.npc.traitwork >= 60) {
    t.npc.discipline += 15;
  }
  if (t.npc.traittech >= 60) {
    t.npc.tech += 20;
  }
  if (t.npc.traitperf >= 90) {
    t.npc.discipline += 10;
  }
  if (t.npc.traitaggro <= 24) {
    t.npc.kind += 20;
  }
  if (t.npc.traitpure >= 51) {
    t.npc.kind += 20;
  }
  if (t.npc.traitartisan >= 51) {
    t.artisanadded = true;
    t.npc.discipline += 10;
  }
  if (t.npc.traitwild >= 75) {
    t.npc.survival += 25;
  }
  if (t.npc.traitstarlet >= 75) {
    t.npc.dancing += 10;
    t.npc.per += 10;
  }
  if (t.npc.traitnerd >= 100) {
    text(' ');
    t.npc.charisma -= 8;
    text(' ');
    t.npc.tech += 5;
    text(' ');
    t.npc.int += 5;
    text(' ');
    t.npc.aca += 5;
    text(' ');
  }
}
