// Migrated from Twine passage "Nursery" (tags: nobr).
import { clone, either, s, setup, t, text, values } from '../../api';

export const meta = { name: 'Nursery', tags: ['nobr'] };

export default function p_Nursery() {
  for (t.testnurse of values(s.nursery)) {
    text('     ');
    if (t.testnurse.state === 0) {
      text('         ');
      if (s.onechild === undefined) {
        text('                 ');
        t.testnurse.state = 1;
        text('         ');
        s.onechild = 1;
        text('    ');
        t.testnurse.mother = t.npc.girlname;
        text('       ');
        t.testnurse.sex = either(0, 1);
        text('    ');
        if (s.birthsex === 1) {
          text('       ');
          t.testnurse.sex = either(0, 0, 0, 1);
          text('       ');
        }
        text('                 ');
        if (s.birthsex === 3) {
          text('       ');
          t.testnurse.sex = either(0, 1, 1, 1);
          text('       ');
        }
        text('              ');
        t.testnurse.smart = t.npc.int;
        text('             ');
        t.testnurse.age = 0;
        text('                                      ');
        t.testnurse.name = 'CHILD';
        text('             ');
        t.testnurse.phys = t.npc.body;
        text('                         ');
        t.testnurse.smart = t.npc.int;
        text('                               ');
        t.testnurse.smart -= either(0, 0, 0, 5, 5);
        text(' ');
        if (s.masterint <= 39) {
          t.testnurse.smart -= 10;
        }
        text(' ');
        if (s.masterint >= 90) {
          t.testnurse.smart += 10;
        }
        text('       ');
        t.testnurse.beauty = t.npc.beauty;
        text('       ');
        t.testnurse.beauty += either(0, 0, 0, 5, 5);
        text('       ');
        t.testnurse.nimble = t.npc.dex;
        text('             ');
        t.testnurse.dis = 0;
        text('             ');
        if (t.npc.traitwork >= 90) {
          t.testnurse.dis += 5;
        }
        text('             ');
        if (t.npc.traitbreed >= 1) {
          t.npc.happiness += 15;
          t.npc.masterlove += 15;
        }
        text('       ');
        t.testnurse.nimble -= either(0, 0, 0, 5, 5);
        text('              ');
        if (setup.raanaExpandedEnabledV1677('children')) {
          text('        ');
          t.raanaFatherNpc = setup.raanaPregnancyFatherV14(t.npc);
          text('       ');
          if (t.raanaFatherNpc !== null && t.raanaFatherNpc !== undefined) {
            text('       ');
            t.testnurse.father = t.raanaFatherNpc.girlname;
            text('       ');
            t.testnurse.raanaFatherRef = setup.raanaNpcRefV14(t.raanaFatherNpc);
            text('       ');
            t.testnurse.raanaFatherBody = t.raanaFatherNpc.body;
            text('       ');
          } else {
            text('       ');
            t.testnurse.father = s.pcFirstName;
            text('       ');
            t.testnurse.raanaFatherRef = 'MC';
            text('       ');
            t.testnurse.raanaFatherBody = undefined;
            text('       ');
          }
          text('       ');
          t.raanaChildGenetics = setup.raanaCreateChildGenetics(t.npc, t.raanaFatherNpc, t.testnurse.sex);
          text(' ');
          setup.raanaDynastyBirthV16143(t.testnurse, t.npc, t.raanaFatherNpc);
          text('       ');
          t.testnurse.raanaGeneticsVersion = t.raanaChildGenetics.version;
          text('       ');
          t.testnurse.raanaParents = t.raanaChildGenetics.parents.slice();
          text('       ');
          t.testnurse.raanaSkillParent = t.raanaChildGenetics.skillParent;
          text('       ');
          t.testnurse.raanaSkillParentRef = t.raanaChildGenetics.skillParentRef;
          text('       ');
          t.testnurse.raanaBodyParent = t.raanaChildGenetics.bodyParent;
          text('       ');
          t.testnurse.raanaBodyParentRef = t.raanaChildGenetics.bodyParentRef;
          text('       ');
          t.testnurse.raanaSendoffParentSnapshot = t.raanaChildGenetics.sendoffParentSnapshot;
          text('       ');
          t.testnurse.raanaSendoffParentSnapshotResolved = true;
          text('       ');
          t.testnurse.raanaGeneticCaps = Object.assign({}, t.raanaChildGenetics.caps);
          text('              ');
          t.testnurse.raanaGroupDonors = clone(t.raanaChildGenetics.groupDonors);
          text('       ');
          t.testnurse.raanaInheritedInitial = Object.assign({}, t.raanaChildGenetics.initial);
          text('       ');
          t.testnurse.raanaInheritedFaith = t.raanaChildGenetics.faith;
          text('              ');
          t.testnurse.raanaRawGeneticStrengthV1564 = t.raanaChildGenetics.rawStrength;
          text('       ');
          t.testnurse.raanaRawGeneticStaminaV1564 = t.raanaChildGenetics.rawStamina;
          text('       ');
          t.testnurse.raanaStageParentStatsV1564 = Object.assign({}, t.raanaChildGenetics.stageParent);
          text('              ');
          t.testnurse.raanaInheritedNobilityV1566 = Math.max(0, Number(t.raanaChildGenetics.nobility) || 0);
          text('       ');
          if (t.testnurse.raanaInheritedNobilityV1566 >= 1) {
            t.testnurse.traitnobi = t.testnurse.raanaInheritedNobilityV1566;
          }
          text('       ');
          if (t.raanaFatherNpc !== null && t.raanaFatherNpc !== undefined) {
            text('       ');
            t.testnurse.raanaInbredTrait = setup.raanaRollInbredTraitV14(t.npc, t.raanaFatherNpc);
            text('       ');
          } else {
            text('       ');
            t.testnurse.raanaInbredTrait = 0;
            text('       ');
          }
          text('       ');
          t.npc.raanaPregnancyFatherRef = undefined;
          text('       ');
          t.npc.raanaPregnancyFatherName = undefined;
          text('       ');
          t.npc.raanaPregnancyFatherSnapshot = undefined;
          text('       ');
          t.npc.raanaPregnancyFatherLockedRef = undefined;
          text('       ');
          t.npc.raanaPregnancyFatherLockedName = undefined;
          text('       ');
          t.npc.raanaPregnancyFatherLockedSnapshot = undefined;
          text('       ');
        } else {
          text(' ');
          t.testnurse.father = s.pcFirstName;
          text(' ');
        }
        text(' ');
        setup.raanaAncestryBirthV16137(t.testnurse, t.npc, setup.raanaExpandedEnabledV1677('children'));
        text(' ');
        s.childevent2 = t.npc.girlname;
        text('             ');
        s.childevent2sex = t.testnurse.sex;
        text('     ');
      }
      text('     ');
    }
    text(' ');
  }
}
