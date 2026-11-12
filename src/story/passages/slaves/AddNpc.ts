// Migrated from Twine passage "AddNpc" (tags: nobr).
import { include, s, t, text } from '../../api';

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
  if (s.slot[65] === 0 && t.stop !== true) {
    s.slot[65] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[66] === 0 && t.stop !== true) {
    s.slot[66] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[67] === 0 && t.stop !== true) {
    s.slot[67] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[68] === 0 && t.stop !== true) {
    s.slot[68] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[69] === 0 && t.stop !== true) {
    s.slot[69] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[70] === 0 && t.stop !== true) {
    s.slot[70] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[71] === 0 && t.stop !== true) {
    s.slot[71] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[72] === 0 && t.stop !== true) {
    s.slot[72] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[73] === 0 && t.stop !== true) {
    s.slot[73] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[74] === 0 && t.stop !== true) {
    s.slot[74] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[75] === 0 && t.stop !== true) {
    s.slot[75] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[76] === 0 && t.stop !== true) {
    s.slot[76] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[77] === 0 && t.stop !== true) {
    s.slot[77] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[78] === 0 && t.stop !== true) {
    s.slot[78] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[79] === 0 && t.stop !== true) {
    s.slot[79] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[80] === 0 && t.stop !== true) {
    s.slot[80] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[81] === 0 && t.stop !== true) {
    s.slot[81] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[82] === 0 && t.stop !== true) {
    s.slot[82] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[83] === 0 && t.stop !== true) {
    s.slot[83] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[84] === 0 && t.stop !== true) {
    s.slot[84] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[85] === 0 && t.stop !== true) {
    s.slot[85] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[86] === 0 && t.stop !== true) {
    s.slot[86] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[87] === 0 && t.stop !== true) {
    s.slot[87] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[88] === 0 && t.stop !== true) {
    s.slot[88] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[89] === 0 && t.stop !== true) {
    s.slot[89] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[90] === 0 && t.stop !== true) {
    s.slot[90] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[91] === 0 && t.stop !== true) {
    s.slot[91] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[92] === 0 && t.stop !== true) {
    s.slot[92] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[93] === 0 && t.stop !== true) {
    s.slot[93] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[94] === 0 && t.stop !== true) {
    s.slot[94] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[95] === 0 && t.stop !== true) {
    s.slot[95] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[96] === 0 && t.stop !== true) {
    s.slot[96] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[97] === 0 && t.stop !== true) {
    s.slot[97] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[98] === 0 && t.stop !== true) {
    s.slot[98] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[99] === 0 && t.stop !== true) {
    s.slot[99] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[100] === 0 && t.stop !== true) {
    s.slot[100] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[101] === 0 && t.stop !== true) {
    s.slot[101] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[102] === 0 && t.stop !== true) {
    s.slot[102] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[103] === 0 && t.stop !== true) {
    s.slot[103] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[104] === 0 && t.stop !== true) {
    s.slot[104] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[105] === 0 && t.stop !== true) {
    s.slot[105] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[106] === 0 && t.stop !== true) {
    s.slot[106] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[107] === 0 && t.stop !== true) {
    s.slot[107] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[108] === 0 && t.stop !== true) {
    s.slot[108] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[109] === 0 && t.stop !== true) {
    s.slot[109] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[110] === 0 && t.stop !== true) {
    s.slot[110] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[111] === 0 && t.stop !== true) {
    s.slot[111] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[112] === 0 && t.stop !== true) {
    s.slot[112] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[113] === 0 && t.stop !== true) {
    s.slot[113] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[114] === 0 && t.stop !== true) {
    s.slot[114] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[115] === 0 && t.stop !== true) {
    s.slot[115] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[116] === 0 && t.stop !== true) {
    s.slot[116] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[117] === 0 && t.stop !== true) {
    s.slot[117] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[118] === 0 && t.stop !== true) {
    s.slot[118] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[119] === 0 && t.stop !== true) {
    s.slot[119] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[120] === 0 && t.stop !== true) {
    s.slot[120] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[121] === 0 && t.stop !== true) {
    s.slot[121] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[122] === 0 && t.stop !== true) {
    s.slot[122] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[123] === 0 && t.stop !== true) {
    s.slot[123] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[124] === 0 && t.stop !== true) {
    s.slot[124] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[125] === 0 && t.stop !== true) {
    s.slot[125] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[126] === 0 && t.stop !== true) {
    s.slot[126] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[127] === 0 && t.stop !== true) {
    s.slot[127] = s.addnpc;
    t.stop = true;
  }
  if (s.slot[128] === 0 && t.stop !== true) {
    s.slot[128] = s.addnpc;
    t.stop = true;
  }
  if (t.npc.reserved4 === 0) {
    text(' ');
    t.allgood = true;
    text(' ');
    include('NewSkills');
    text(' ');
    t.npc.reserved4 = 1;
    text(' ');
    t.newadded = true;
    text(' ');
  }
  delete s.addnpc;
}
