// Migrated from Twine passage "AddNpc" (tags: nobr).
import { include, random, s, setup, t, text } from '../../api';

export const meta = { name: 'AddNpc', tags: ['nobr'] };

export default function p_AddNpc() {
  delete t.stop;
  if (s.slot[1] === 0) {
    s.slot[1] = s.addnpc;
    t.stop = true;
    t.stoppet = 1;
  }
  if (s.slot[2] === 0 && t.stop !== true) {
    s.slot[2] = s.addnpc;
    t.stop = true;
    t.stoppet = 2;
  }
  if (s.slot[3] === 0 && t.stop !== true) {
    s.slot[3] = s.addnpc;
    t.stop = true;
    t.stoppet = 3;
  }
  if (s.slot[4] === 0 && t.stop !== true) {
    s.slot[4] = s.addnpc;
    t.stop = true;
    t.stoppet = 4;
  }
  if (s.slot[5] === 0 && t.stop !== true) {
    s.slot[5] = s.addnpc;
    t.stop = true;
    t.stoppet = 5;
  }
  if (s.slot[6] === 0 && t.stop !== true) {
    s.slot[6] = s.addnpc;
    t.stop = true;
    t.stoppet = 6;
  }
  if (s.slot[7] === 0 && t.stop !== true) {
    s.slot[7] = s.addnpc;
    t.stop = true;
    t.stoppet = 7;
  }
  if (s.slot[8] === 0 && t.stop !== true) {
    s.slot[8] = s.addnpc;
    t.stop = true;
    t.stoppet = 8;
  }
  if (s.slot[9] === 0 && t.stop !== true) {
    s.slot[9] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[10] === 0 && t.stop !== true) {
    s.slot[10] = s.addnpc;
    t.stop = true;
    s.slot10 = s.addnpc;
  }
  if (s.slot[11] === 0 && t.stop !== true) {
    s.slot[11] = s.addnpc;
    t.stop = true;
    s.slot11 = s.addnpc;
  }
  if (s.slot[12] === 0 && t.stop !== true) {
    s.slot[12] = s.addnpc;
    t.stop = true;
    s.slot12 = s.addnpc;
  }
  if (s.slot[13] === 0 && t.stop !== true) {
    s.slot[13] = s.addnpc;
    t.stop = true;
    s.slot13 = s.addnpc;
  }
  if (s.slot[14] === 0 && t.stop !== true) {
    s.slot[14] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[15] === 0 && t.stop !== true) {
    s.slot[15] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[16] === 0 && t.stop !== true) {
    s.slot[16] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[17] === 0 && t.stop !== true) {
    s.slot[17] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[18] === 0 && t.stop !== true) {
    s.slot[18] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[19] === 0 && t.stop !== true) {
    s.slot[19] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[20] === 0 && t.stop !== true) {
    s.slot[20] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[21] === 0 && t.stop !== true) {
    s.slot[21] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[22] === 0 && t.stop !== true) {
    s.slot[22] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[23] === 0 && t.stop !== true) {
    s.slot[23] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[24] === 0 && t.stop !== true) {
    s.slot[24] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[25] === 0 && t.stop !== true) {
    s.slot[25] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[26] === 0 && t.stop !== true) {
    s.slot[26] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[27] === 0 && t.stop !== true) {
    s.slot[27] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[28] === 0 && t.stop !== true) {
    s.slot[28] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[29] === 0 && t.stop !== true) {
    s.slot[29] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[30] === 0 && t.stop !== true) {
    s.slot[30] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[31] === 0 && t.stop !== true) {
    s.slot[31] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[32] === 0 && t.stop !== true) {
    s.slot[32] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[33] === 0 && t.stop !== true) {
    s.slot[33] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[34] === 0 && t.stop !== true) {
    s.slot[34] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[35] === 0 && t.stop !== true) {
    s.slot[35] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[36] === 0 && t.stop !== true) {
    s.slot[36] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[37] === 0 && t.stop !== true) {
    s.slot[37] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[38] === 0 && t.stop !== true) {
    s.slot[38] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[39] === 0 && t.stop !== true) {
    s.slot[39] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[40] === 0 && t.stop !== true) {
    s.slot[40] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[41] === 0 && t.stop !== true) {
    s.slot[41] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[42] === 0 && t.stop !== true) {
    s.slot[42] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[43] === 0 && t.stop !== true) {
    s.slot[43] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[44] === 0 && t.stop !== true) {
    s.slot[44] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[45] === 0 && t.stop !== true) {
    s.slot[45] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[46] === 0 && t.stop !== true) {
    s.slot[46] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[47] === 0 && t.stop !== true) {
    s.slot[47] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[48] === 0 && t.stop !== true) {
    s.slot[48] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[49] === 0 && t.stop !== true) {
    s.slot[49] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[50] === 0 && t.stop !== true) {
    s.slot[50] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[51] === 0 && t.stop !== true) {
    s.slot[51] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[52] === 0 && t.stop !== true) {
    s.slot[52] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[53] === 0 && t.stop !== true) {
    s.slot[53] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[54] === 0 && t.stop !== true) {
    s.slot[54] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[55] === 0 && t.stop !== true) {
    s.slot[55] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[56] === 0 && t.stop !== true) {
    s.slot[56] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[57] === 0 && t.stop !== true) {
    s.slot[57] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[58] === 0 && t.stop !== true) {
    s.slot[58] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[59] === 0 && t.stop !== true) {
    s.slot[59] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[60] === 0 && t.stop !== true) {
    s.slot[60] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[61] === 0 && t.stop !== true) {
    s.slot[61] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[62] === 0 && t.stop !== true) {
    s.slot[62] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[63] === 0 && t.stop !== true) {
    s.slot[63] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[64] === 0 && t.stop !== true) {
    s.slot[64] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[65] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(65)) {
    s.slot[65] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[66] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(66)) {
    s.slot[66] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[67] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(67)) {
    s.slot[67] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[68] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(68)) {
    s.slot[68] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[69] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(69)) {
    s.slot[69] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[70] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(70)) {
    s.slot[70] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[71] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(71)) {
    s.slot[71] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[72] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(72)) {
    s.slot[72] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[73] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(73)) {
    s.slot[73] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[74] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(74)) {
    s.slot[74] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[75] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(75)) {
    s.slot[75] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[76] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(76)) {
    s.slot[76] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[77] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(77)) {
    s.slot[77] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[78] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(78)) {
    s.slot[78] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[79] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(79)) {
    s.slot[79] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[80] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(80)) {
    s.slot[80] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[81] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(81)) {
    s.slot[81] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[82] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(82)) {
    s.slot[82] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[83] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(83)) {
    s.slot[83] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[84] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(84)) {
    s.slot[84] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[85] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(85)) {
    s.slot[85] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[86] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(86)) {
    s.slot[86] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[87] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(87)) {
    s.slot[87] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[88] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(88)) {
    s.slot[88] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[89] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(89)) {
    s.slot[89] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[90] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(90)) {
    s.slot[90] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[91] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(91)) {
    s.slot[91] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[92] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(92)) {
    s.slot[92] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[93] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(93)) {
    s.slot[93] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[94] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(94)) {
    s.slot[94] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[95] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(95)) {
    s.slot[95] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[96] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(96)) {
    s.slot[96] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[97] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(97)) {
    s.slot[97] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[98] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(98)) {
    s.slot[98] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[99] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(99)) {
    s.slot[99] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[100] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(100)) {
    s.slot[100] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[101] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(101)) {
    s.slot[101] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[102] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(102)) {
    s.slot[102] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[103] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(103)) {
    s.slot[103] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[104] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(104)) {
    s.slot[104] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[105] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(105)) {
    s.slot[105] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[106] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(106)) {
    s.slot[106] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[107] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(107)) {
    s.slot[107] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[108] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(108)) {
    s.slot[108] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[109] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(109)) {
    s.slot[109] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[110] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(110)) {
    s.slot[110] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[111] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(111)) {
    s.slot[111] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[112] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(112)) {
    s.slot[112] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[113] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(113)) {
    s.slot[113] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[114] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(114)) {
    s.slot[114] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[115] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(115)) {
    s.slot[115] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[116] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(116)) {
    s.slot[116] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[117] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(117)) {
    s.slot[117] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[118] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(118)) {
    s.slot[118] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[119] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(119)) {
    s.slot[119] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[120] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(120)) {
    s.slot[120] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[121] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(121)) {
    s.slot[121] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[122] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(122)) {
    s.slot[122] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[123] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(123)) {
    s.slot[123] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[124] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(124)) {
    s.slot[124] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[125] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(125)) {
    s.slot[125] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[126] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(126)) {
    s.slot[126] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[127] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(127)) {
    s.slot[127] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[128] === 0 && t.stop !== true && setup.raanaGarrisonVanillaSlotOpenV1645(128)) {
    s.slot[128] = s.addnpc;
    t.stop = true;
  }
  setup.raanaGarrisonEnsureSlotsV1645();
  for (t.raanaGa = 137; t.raanaGa <= setup.raanaGarrisonDormMaxSlotV1645(); t.raanaGa++) {
    text(' ');
    if (t.stop !== true && s.slot[t.raanaGa] === 0) {
      text(' ');
      s.slot[t.raanaGa] = s.addnpc;
      t.stop = true;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (t.npc.reserved4 === 0) {
    text(' ');
    t.raanaUniqueOriginV16136 = {
      roam: Number(t.outadd),
      family: s.addfam === true,
      child: s.addingchild === true,
      capture: s.takeslot >= 1,
      captive: Number(t.takenid),
      original: String(t.carryname || t.name || '')
        .trim()
        .toUpperCase(),
    };
    text(' ');
    t.allgood = true;
    text(' ');
    include('NewSkills');
    text('  ');
    if (
      t.raanaTakenCompany === 'Urban Titans' &&
      t.raanaTakenAddictionV1658 !== null &&
      t.raanaTakenAddictionV1658 !== undefined
    ) {
      text(' ');
      t.npc.traitaddict = t.raanaTakenAddictionV1658.type;
      text(' ');
      t.npc.traitaddictstr = t.raanaTakenAddictionV1658.strength;
      text(' ');
      t.npc.traitaddictgood = 0;
      text(' ');
    }
    text('  ');
    if (
      s.raanaTitanLieutenantAdding === 373 ||
      s.raanaTitanLieutenantAdding === 374 ||
      s.raanaTitanLieutenantAdding === 375
    ) {
      text(' ');
      t.npc.raanaTitanLieutenant = s.raanaTitanLieutenantAdding;
      text(' ');
      t.npc.traitcompany = 'Urban Titans';
      t.npc.aback5 = 'Urban Titans';
      text(' ');
      if (s.raanaTitanLieutenantAdding === 373) {
        t.npc.girlname = 'Darius';
        t.npc.last = 'Kroll';
      }
      text(' ');
      if (s.raanaTitanLieutenantAdding === 374) {
        t.npc.girlname = 'Magnus';
        t.npc.last = 'Voss';
      }
      text(' ');
      if (s.raanaTitanLieutenantAdding === 375) {
        t.npc.girlname = 'Ronan';
        t.npc.last = 'Harker';
      }
      text('   ');
      if (s.raanaTitanAddictionExempt === undefined) {
        text(' ');
        s.raanaTitanAddictionExempt = random(373, 375);
        text(' ');
      }
      text(' ');
      if (s.raanaTitanLieutenantAdding === s.raanaTitanAddictionExempt) {
        text(' ');
        t.npc.traitaddict = 0;
        t.npc.traitaddictstr = 0;
        t.npc.traitaddictgood = 0;
        text(' ');
      } else {
        text('  ');
        t.npc.traitaddict = random(1, 6);
        text(' ');
        t.npc.traitaddictstr = random(10, 65);
        text(' ');
        t.npc.traitaddictgood = 0;
        text(' ');
      }
      text(' ');
      delete s.raanaTitanLieutenantAdding;
      text(' ');
    }
    text('  ');
    if (s.raanaVeraAdding === true) {
      text(' ');
      t.vera = s.raanaVeraBusinessRollV1676;
      text(' ');
      t.npc.raanaBusinessRolledV1676 = true;
      text(' ');
      t.npc.raanaVeraKestrel = true;
      t.npc.raanaVeraVariant = t.vera.variant;
      text(' ');
      t.npc.raanaEvilBitch = true;
      text(' ');
      t.npc.girlname = 'Vera';
      t.npc.last = 'Kestrel';
      t.npc.girlid = t.vera.girlid;
      text(' ');
      t.npc.age = t.vera.age;
      t.npc.body = t.vera.body;
      t.npc.orgbody = t.vera.body;
      text(' ');
      t.npc.ah = t.vera.height;
      t.npc.aw = t.vera.weight;
      text(' ');
      t.npc.willpower = t.vera.stats.willpower;
      text(' ');
      t.npc.kind = t.vera.stats.kindness;
      text(' ');
      t.npc.discipline = t.vera.stats.discipline;
      text(' ');
      t.npc.int = t.vera.stats.intelligence;
      text(' ');
      t.npc.dex = t.vera.stats.dexterity;
      text(' ');
      t.npc.str = t.vera.stats.strength;
      text(' ');
      t.npc.beauty = t.vera.stats.beauty;
      text(' ');
      t.npc.charisma = t.vera.stats.charisma;
      text(' ');
      t.npc.maxstamina = t.vera.stats.max_stamina;
      text(' ');
      t.npc.aca = t.vera.stats.academics;
      text(' ');
      t.npc.admin = t.vera.stats.administration;
      text(' ');
      t.npc.med = t.vera.stats.medicine;
      text(' ');
      t.npc.tech = t.vera.stats.tech;
      text(' ');
      t.npc.occult = t.vera.stats.occult;
      text(' ');
      t.npc.melee = t.vera.stats.melee;
      text(' ');
      t.npc.ranged = t.vera.stats.ranged;
      text(' ');
      t.npc.domestic = t.vera.stats.domestic;
      text(' ');
      t.npc.acro = t.vera.stats.acrobatics;
      text(' ');
      t.npc.dancing = t.vera.stats.dancing;
      text(' ');
      t.npc.per = t.vera.stats.performance;
      text(' ');
      t.npc.singing = t.vera.stats.singing;
      text(' ');
      t.npc.garden = t.vera.stats.gardening;
      text(' ');
      t.npc.survival = t.vera.stats.survival;
      text(' ');
      t.npc.likesadist = t.vera.stats.corruption;
      text(' ');
      t.npc.lesbian = t.vera.stats.lesbian_devotion;
      text(' ');
      t.npc.devotion = t.vera.stats.devotion;
      text(' ');
      t.npc.warfame = t.vera.stats.fame;
      text(' ');
      t.npc.prest = t.vera.stats.prestige;
      text(' ');
      t.npc.prostscore = t.vera.stats.notoriety;
      text(' ');
      t.npc.taint = t.vera.stats.taint;
      text(' ');
      t.npc.pussyxp = t.vera.stats.vaginal_skill;
      text(' ');
      t.npc.analxp = t.vera.stats.anal_proficiency;
      text(' ');
      t.npc.oralxp = t.vera.stats.oral_skill;
      text(' ');
      t.npc.deepxp = t.vera.stats.deepthroat_skill;
      text(' ');
      t.npc.kissingxp = t.vera.stats.kissing_skill;
      text(' ');
      t.npc.likepussy = t.vera.stats.like_vaginal;
      text(' ');
      t.npc.likeanal = t.vera.stats.like_anal;
      text(' ');
      t.npc.likeoral = t.vera.stats.like_oral;
      text(' ');
      t.npc.traitpure = 0;
      t.npc.traittech = 100;
      text(' ');
      t.npc.traitcrack = 100;
      t.npc.traitammo = 100;
      text(' ');
      t.npc.traitcompany = 'Urban Titans';
      t.npc.aback5 = 'Urban Titans';
      text(' ');
      t.npc.armorwear = 'stealth';
      t.npc.meleeweapon = 'none';
      t.npc.weapon = 'none';
      t.npc.wear = 'casual';
      text(' ');
      t.npc.toughness = t.vera.maxhealth;
      t.npc.health = 10;
      text(' ');
      delete s.raanaVeraBusinessRollV1676;
      delete s.raanaVeraAdding;
      text(' ');
    }
    text('  ');
    if (s.raanaMerchantDaughterAdding === true) {
      text(' ');
      t.md = setup.raanaMerchantDaughterProfileV1608();
      text(' ');
      t.npc.raanaMerchantDaughter = true;
      t.npc.raanaTeenSurvivor = true;
      t.npc.raanaTeenResolved = false;
      t.npc.raanaTeenPath = '';
      text(' ');
      t.npc.age = 14;
      t.npc.agedays = 0;
      t.npc.body = t.md.body;
      t.npc.orgbody = t.md.body;
      t.npc.ah = t.md.height;
      t.npc.aw = t.md.weight;
      t.npc.girlid = t.md.girlid;
      text(' ');
      t.npc.willpower = 0;
      t.npc.kind = 80;
      t.npc.discipline = 10;
      t.npc.int = 10;
      t.npc.dex = 20;
      t.npc.str = 10;
      t.npc.beauty = t.md.beauty;
      t.npc.charisma = 10;
      t.npc.maxstamina = 20;
      text(' ');
      t.npc.aca = 10;
      t.npc.admin = 10;
      t.npc.med = 10;
      t.npc.tech = 10;
      t.npc.occult = 0;
      t.npc.melee = 10;
      t.npc.ranged = 10;
      t.npc.domestic = 0;
      t.npc.acro = 10;
      t.npc.dancing = 20;
      t.npc.per = 10;
      t.npc.singing = t.md.singing;
      t.npc.garden = 0;
      t.npc.survival = 0;
      text(' ');
      t.npc.likesadist = 10;
      t.npc.lesbian = 0;
      t.npc.devotion = t.md.devotion;
      t.npc.warfame = 0;
      t.npc.prest = 0;
      t.npc.prostscore = 0;
      t.npc.taint = 0;
      text(' ');
      t.npc.pussyxp = 0;
      t.npc.analxp = 0;
      t.npc.oralxp = 0;
      t.npc.deepxp = 0;
      t.npc.kissingxp = 10;
      t.npc.likepussy = 0;
      t.npc.likeanal = 0;
      t.npc.likeoral = 0;
      text(' ');
      t.npc.traitmat = 100;
      t.npc.traitsu = 100;
      t.npc.traitjaded = 100;
      t.npc.traitperf = 30;
      t.npc.traitbrat = 0;
      t.npc.traitrel = 2;
      text(' ');
      t.npc.status = 2;
      t.npc.ostatus = 2;
      t.npc.masterlove = 40;
      t.npc.scarefactor = 0;
      t.npc.afraid = 5;
      t.npc.happiness = 10;
      text(' ');
      t.npc.wear = 'casual';
      t.npc.armorwear = 'none';
      t.npc.meleeweapon = 'none';
      t.npc.weapon = 'none';
      text(' ');
      t.npc.toughness = t.md.toughness;
      t.npc.health = t.md.toughness;
      t.npc.tempstamina = t.npc.maxstamina;
      text(' ');
      delete s.raanaMerchantDaughterAdding;
      text(' ');
    }
    text('  ');
    if (s.raanaFirstTitanAdding === true) {
      text(' ');
      t.ft = s.raanaLaraBusinessRollV1676;
      text(' ');
      t.npc.raanaBusinessRolledV1676 = true;
      text(' ');
      t.npc.raanaFirstTitan = true;
      t.npc.raanaTitle = 'The First Titan';
      t.npc.raanaFirstTitanVariant = t.ft.variant;
      text(' ');
      t.npc.girlname = 'Lara';
      t.npc.last = 'Veyr';
      t.npc.girlid = t.ft.girlid;
      text(' ');
      t.npc.age = t.ft.age;
      t.npc.body = 2;
      t.npc.orgbody = 2;
      t.npc.ah = t.ft.height;
      t.npc.aw = t.ft.weight;
      text(' ');
      t.npc.willpower = t.ft.willpower;
      t.npc.kind = 0;
      t.npc.discipline = t.ft.discipline;
      t.npc.int = t.ft.int;
      t.npc.dex = t.ft.dex;
      t.npc.str = t.ft.str;
      text(' ');
      t.npc.beauty = t.ft.beauty;
      t.npc.charisma = t.ft.charisma;
      t.npc.maxstamina = t.ft.maxstamina;
      t.npc.aca = 0;
      t.npc.admin = t.ft.admin;
      t.npc.med = 0;
      t.npc.tech = t.ft.tech;
      text(' ');
      t.npc.occult = t.ft.occult;
      t.npc.melee = t.ft.melee;
      t.npc.ranged = t.ft.ranged;
      t.npc.domestic = 0;
      t.npc.acro = t.ft.acro;
      t.npc.dancing = 0;
      t.npc.per = 0;
      t.npc.singing = 0;
      t.npc.garden = 0;
      t.npc.survival = t.ft.survival;
      text(' ');
      t.npc.likesadist = t.ft.likesadist;
      t.npc.lesbian = 100;
      t.npc.devotion = 130;
      t.npc.warfame = t.ft.warfame;
      t.npc.prest = t.ft.prest;
      t.npc.prostscore = 0;
      t.npc.taint = 0;
      text(' ');
      t.npc.pussyxp = t.ft.pussyxp;
      t.npc.analxp = 100;
      t.npc.oralxp = t.ft.oralxp;
      t.npc.deepxp = 0;
      t.npc.kissingxp = t.ft.kissingxp;
      t.npc.likepussy = 100;
      t.npc.likeanal = 100;
      t.npc.likeoral = 100;
      text(' ');
      t.npc.traitvanilla = 0;
      t.npc.traitpure = 0;
      t.npc.traitbrawler = 100;
      t.npc.traitwarrior = 100;
      t.npc.traitdom = t.ft.traitdom;
      t.npc.traitsize = t.ft.traitsize;
      t.npc.traitun = t.ft.traitun;
      t.npc.traitdead = t.ft.traitdead;
      t.npc.traitman = t.ft.traitman;
      text(' ');
      t.npc.traitperv = 100;
      t.npc.traitnobi = 100;
      t.npc.traitextro = 100;
      t.npc.traitwild = 100;
      t.npc.traitaggro = t.ft.traitaggro;
      t.npc.traitanal = t.ft.traitanal;
      text(' ');
      t.npc.traitweapon = 6;
      t.npc.raanaNitojutsu = 1;
      t.npc.traitcompany = 'Urban Titans';
      t.npc.aback5 = 'Urban Titans';
      t.npc.traitrel = 66;
      t.npc.himp = 3;
      text(' ');
      t.npc.status = 1;
      t.npc.ostatus = 1;
      t.npc.masterlove = 0;
      t.npc.scarefactor = 10;
      t.npc.afraid = 0;
      t.npc.happiness = 20;
      text(' ');
      t.npc.armorwear = 'stealth';
      t.npc.meleeweapon = 'none';
      t.npc.weapon = 'none';
      t.npc.wear = 'casual';
      text('  ');
      t.npc.toughness = t.ft.maxhealth;
      t.npc.health = 10;
      text(' ');
      setup.raanaLaraQuestInitV1696(t.npc);
      text(' ');
      delete s.raanaLaraBusinessRollV1676;
      delete s.raanaFirstTitanAdding;
      text(' ');
    }
    text(' ');
    setup.raanaUniqueNpcRememberV16136(t.npc, t.raanaUniqueOriginV16136);
    text(' ');
    t.npc.reserved4 = 1;
    text(' ');
    t.newadded = true;
    text(' ');
  }
  delete s.addnpc;
}
