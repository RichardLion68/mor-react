// Migrated from Twine passage "CCCP" (tags: nobr gray no-transition).
import {
  action,
  clone,
  either,
  el,
  goto,
  hovertip,
  html,
  image,
  include,
  link,
  random,
  s,
  setup,
  show,
  t,
  text,
} from '../../api';

export const meta = { name: 'CCCP', tags: ['nobr', 'gray', 'no-transition'] };

export default function p_CCCP() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'introleft' }, () => {
          html('<div class="headsign">ATTRIBUTES &amp; Skills</div>');
          if (s.addingnpc === undefined) {
            text(' ');
            s.missiontake = true;
            text(' ');
            s.pt_war = s.nurq.war;
            text(' ');
            s.pt_war *= 1.2;
            text(' ');
            s.pt_phys = s.nurq.phys;
            text(' ');
            s.pt_phys *= 1.5;
            text(' ');
            s.pt_cor = s.nurq.cor;
            text(' ');
            s.pt_will = s.nurq.will;
            text(' ');
            s.pt_dis = s.nurq.dis;
            text(' ');
            s.pt_int = s.nurq.int;
            text(' ');
            s.pt_edu = s.nurq.edu;
            text(' ');
            s.pt_edu *= 1.5;
            text(' ');
            s.pt_sur = s.nurq.sur;
            text('  ');
            if (s.pt_war <= 9) {
              s.pt_war = 10;
            }
            text(' ');
            if (s.pt_phys <= 9) {
              s.pt_phys = 10;
            }
            text(' ');
            if (s.pt_will <= 9) {
              s.pt_will = 10;
            }
            text(' ');
            if (s.pt_dis <= 9) {
              s.pt_dis = 10;
            }
            text(' ');
            if (s.pt_int <= 9) {
              s.pt_int = 10;
            }
            text(' ');
            if (s.pt_edu <= 9) {
              s.pt_edu = 10;
            }
            text(' ');
            if (s.pt_sur <= 9) {
              s.pt_sur = 10;
            }
            text(' ');
            s.pt_war = Math.round(s.pt_war);
            text(' ');
            s.pt_phys = Math.round(s.pt_phys);
            text(' ');
            s.pt_edu = Math.round(s.pt_edu);
            text(' ');
            t.ranstart = true;
            text(' ');
            t.noshow = true;
            text(' ');
            t.cccp = true;
            text(' ');
            include('CCCPBase');
            text(' ');
            include('IncludeSlave');
            text(' ');
            t.lastn = t.npc.actnpc;
            text(' ');
            t.lastn += 1;
            text(' ');
            s.c_npc = 'av' + t.lastn;
            text('  ');
            s.avatraits = 6;
            text(' ');
            s.cccpskillpage = 1;
            text(' ');
            s.cccptraitpage = 1;
            text(' ');
            s.addingnpc = 1;
            text(' ');
            s.nurserystat = 1;
            text(' ');
          }
          text(' ');
          if (s.addingnpc === 1) {
            text(' ');
            s.nodel = true;
            text(' ');
            include('IniTop');
            text('  ');
            if (s.inherit === undefined) {
              text(' ');
              t.npc.beauty = t.inherit_beauty;
              text('  ');
              t.npc.int = t.temp.smart;
              text(' ');
              s.cccpintcap = t.temp.smart;
              text(' ');
              t.npc.mother = t.temp.mother;
              text('  ');
              if (t.temp.father !== undefined) {
                t.npc.father = t.temp.father;
              }
              text(' ');
              if (t.temp.raanaFatherRef !== undefined) {
                t.npc.raanaFatherRef = t.temp.raanaFatherRef;
              }
              text(' ');
              if (t.temp.raanaInbredTrait !== undefined) {
                t.npc.traitin = t.temp.raanaInbredTrait;
              }
              text('   ');
              setup.raanaGeneticsMaterializeV16150(t.npc, t.temp);
              text(' ');
              if (setup.raanaExpandedEnabledV1677('children')) {
                setup.raanaEnsureGroupedChildGeneticsV1553(t.temp);
              }
              text(' ');
              if (setup.raanaGeneticsEligibleV16150(t.temp) && t.temp.raanaGeneticCaps !== undefined) {
                text(' ');
                t.npc.raanaGeneticsVersion = t.temp.raanaGeneticsVersion;
                text(' ');
                t.npc.raanaParents = t.temp.raanaParents.slice();
                text(' ');
                t.npc.raanaSkillParent = t.temp.raanaSkillParent;
                text(' ');
                t.npc.raanaSkillParentRef = t.temp.raanaSkillParentRef;
                text(' ');
                t.npc.raanaBodyParent = t.temp.raanaBodyParent;
                text(' ');
                t.npc.raanaBodyParentRef = t.temp.raanaBodyParentRef;
                text(' ');
                if (t.temp.raanaSendoffParentSnapshot === 'MC') {
                  t.npc.raanaSendoffParentSnapshot = 'MC';
                  t.npc.raanaSendoffParentSnapshotResolved = true;
                } else if (t.temp.raanaSendoffParentSnapshot !== undefined) {
                  t.npc.raanaSendoffParentSnapshot = clone(t.temp.raanaSendoffParentSnapshot);
                  t.npc.raanaSendoffParentSnapshotResolved = true;
                }
                text(' ');
                t.npc.raanaGeneticCaps = Object.assign({}, t.temp.raanaGeneticCaps);
                text(' ');
                if (t.temp.raanaGroupDonors !== undefined) {
                  t.npc.raanaGroupDonors = clone(t.temp.raanaGroupDonors);
                }
                text(' ');
                if (t.temp.raanaInheritedInitial !== undefined) {
                  t.npc.raanaInheritedInitial = Object.assign({}, t.temp.raanaInheritedInitial);
                }
                text(' ');
                if (t.temp.raanaInheritedFaith !== undefined) {
                  t.npc.raanaInheritedFaith = t.temp.raanaInheritedFaith;
                }
                text(' ');
                if (t.temp.raanaRawGeneticStrengthV1564 !== undefined) {
                  t.npc.raanaRawGeneticStrengthV1564 = t.temp.raanaRawGeneticStrengthV1564;
                }
                text(' ');
                if (t.temp.raanaRawGeneticStaminaV1564 !== undefined) {
                  t.npc.raanaRawGeneticStaminaV1564 = t.temp.raanaRawGeneticStaminaV1564;
                }
                text(' ');
                if (t.temp.raanaStageParentStatsV1564 !== undefined) {
                  t.npc.raanaStageParentStatsV1564 = Object.assign({}, t.temp.raanaStageParentStatsV1564);
                }
                text('  ');
                if (t.temp.raanaInheritedNobilityV1566 !== undefined) {
                  t.npc.raanaInheritedNobilityV1566 = t.temp.raanaInheritedNobilityV1566;
                }
                text(' ');
              }
              text(' ');
              s.cccpintcap += either(5, 5, 10, 0, 5, -5);
              text(' ');
              if (s.mctraitbrain >= 100 || s.masterint >= 130) {
                s.cccpintcap += 5;
              }
              text(' ');
              if (s.mctraitbrain >= 100) {
                s.cccpintcap += 5;
              }
              text('  ');
              t.npc.beauty = t.temp.beauty;
              text(' ');
              t.npc.beauty += either(-5, 5, 5, 10, 0, 0, 0, 0, 6, -10);
              text(' ');
              if (s.mctraitat >= 100) {
                t.npc.beauty += either(5, 5, 10, 0, 0, 0, 0, 6);
              }
              text('  ');
              if (setup.raanaGeneticsEligibleV16150(t.temp) && t.temp.raanaInheritedInitial !== undefined) {
                text(' ');
                if (t.temp.raanaInheritedInitial.beauty !== undefined) {
                  t.npc.beauty = t.temp.raanaInheritedInitial.beauty;
                }
                text(' ');
                if (t.temp.raanaInheritedInitial.int !== undefined) {
                  t.raanaVanillaIntCapDelta = s.cccpintcap;
                  t.raanaVanillaIntCapDelta -= t.temp.smart;
                  t.npc.int = t.temp.raanaInheritedInitial.int;
                  s.cccpintcap = t.temp.raanaInheritedInitial.int;
                  s.cccpintcap += t.raanaVanillaIntCapDelta;
                }
                text(' ');
                if (t.temp.raanaInheritedInitial.dex !== undefined) {
                  t.npc.dex = t.temp.raanaInheritedInitial.dex;
                }
                text(' ');
              }
              text('  ');
              if (t.temp.phys >= 10 && t.temp.sex === 0) {
                t.inherit_body = 3;
              }
              text('   ');
              if (t.temp.sex === 0) {
                text(' ');
                t.inherit_body = t.temp.phys;
                text(' ');
              }
              text('  ');
              if (t.temp.sex === 1) {
                text(' ');
                if (
                  t.temp.raanaFatherRef !== undefined &&
                  t.temp.raanaFatherRef !== 'MC' &&
                  t.temp.raanaFatherBody !== undefined
                ) {
                  text(' ');
                  t.inherit_body = t.temp.raanaFatherBody;
                  text(' ');
                } else {
                  text(' ');
                  t.inherit_body = either(6, 6, 7);
                  text(' ');
                  if (s.mctraitmountain >= 100) {
                    t.inherit_body += 1;
                  }
                  text(' ');
                  if (s.masterstrength >= 130) {
                    t.inherit_body += 1;
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              t.npc.orgbody = t.inherit_body;
              text('  ');
              if (setup.raanaExpandedEnabledV1677('children')) {
                setup.raanaFinalizeChildInheritanceV1564(t.npc);
              }
              text(' ');
              if (setup.raanaExpandedEnabledV1677('children')) {
                setup.raanaEnsureChildNobilityV1566(t.npc);
              }
              text('   ');
              if (t.npc.sex === 0) {
                text(' ');
                t.npc.body = 1;
                text(' ');
                t.npc.aw = random(29, 35);
                text(' ');
                t.npc.ah = random(130, 145);
                text(' ');
              }
              text('  ');
              if (t.npc.sex === 1) {
                text(' ');
                t.npc.body = 1;
                text(' ');
                t.npc.aw = random(32, 40);
                text(' ');
                t.npc.ah = random(132, 150);
                text(' ');
              }
              text('  ');
              t.npc.likesadist = s.nurq.cor / 2;
              text(' ');
              t.npc.likesadist = Math.round(t.npc.likesadist);
              text(' ');
              if (t.npc.likesadist < 0) {
                t.npc.likesadist = 0;
              }
              text('  ');
              if (s.nurq.cor >= 40) {
                text(' ');
                t.npc.traitperv = either(0, 0, 50, 100);
                text(' ');
                if (t.npc.sex === 0) {
                  text(' ');
                  t.npc.traitnymfo = either(0, 0, 50, 100);
                  text(' ');
                  t.npc.traitoralfix = either(0, 0, 50, 100);
                  text(' ');
                  t.npc.traitdaddy = either(0, 0, 50, 100);
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              t.npc.admin = 1;
              text('  ');
              t.npc.traitrel = s.mcrel.faith;
              text(' ');
              if (
                setup.raanaGeneticsEligibleV16150(t.temp) &&
                t.temp.raanaInheritedFaith !== undefined &&
                t.temp.raanaInheritedFaith !== null
              ) {
                t.npc.traitrel = t.temp.raanaInheritedFaith;
              }
              text(' ');
              t.npc.devotion = random(1, 15);
              text(' ');
              t.npc.status = 9;
              text(' ');
              t.npc.mychild = true;
              text(' ');
              setup.raanaAncestryMaterializeV16137(t.npc, t.temp);
              text(' ');
              setup.raanaDynastyMaterializeV16143(t.npc, t.temp);
              text(' ');
              t.npc.raanaHouseBornV16143 = true;
              text(' ');
              t.npc.arousal = 0;
              text(' ');
              t.npc.masterlove = 70;
              text(' ');
              s.inherit = 1;
              text(' ');
            }
            text('  ');
            t.raanaInheritance = setup.raanaChildInheritancePreview(t.npc);
            text('  ');
            t.strcap = 45;
            text(' ');
            t.meleecap = 60;
            text(' ');
            t.rangedcap = 50;
            text(' ');
            t.dexcap = 75;
            text(' ');
            t.stamcap = 45;
            text(' ');
            t.willcap = 45;
            text(' ');
            t.admincap = 25;
            text(' ');
            t.charcap = 50;
            text(' ');
            t.intcap = s.cccpintcap;
            text(' ');
            t.discap = s.nurq.dis;
            text(' ');
            if (t.discap >= 80) {
              t.discap = 80;
            }
            text('  ');
            t.skillcap = 60;
            text(' ');
            if (s.mctraitz >= 100) {
              t.skillcap = 70;
            }
            text(' ');
            if (t.npc.traitmental >= 100) {
              t.intcap -= 10;
            }
            text('  ');
            if (t.npc.sex === 0) {
              t.strcap = 35;
              t.meleecap = 50;
            }
            text('  ');
            if (s.mctraitmountain >= 100) {
              t.strcap += 25;
              t.meleecap += 15;
              t.stamcap += 10;
            }
            text(' ');
            if (
              t.npc.raanaInheritedInitial !== undefined &&
              t.npc.raanaInheritedInitial.dex !== undefined &&
              t.npc.raanaInheritedInitial.dex > t.dexcap
            ) {
              t.dexcap = t.npc.raanaInheritedInitial.dex;
            }
            text(' ');
            if (s.mctraitsniper >= 100) {
              t.rangedcap += 15;
            }
            text('  ');
            if (t.npc.int > t.intcap) {
              text(' ');
              t.temprefund = t.npc.int;
              text(' ');
              t.temprefund -= t.intcap;
              text(' ');
              t.npc.int -= t.temprefund;
              text(' ');
              s.pt_int += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.str > t.strcap) {
              text(' ');
              t.temprefund = t.npc.str;
              text(' ');
              t.temprefund -= t.strcap;
              text(' ');
              t.npc.str -= t.temprefund;
              text(' ');
              s.pt_phys += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.dex > t.dexcap) {
              text(' ');
              t.temprefund = t.npc.dex;
              text(' ');
              t.temprefund -= t.dexcap;
              text(' ');
              t.npc.dex -= t.temprefund;
              text(' ');
              s.pt_phys += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.charisma > t.charcap) {
              text(' ');
              t.temprefund = t.npc.charisma;
              text(' ');
              t.temprefund -= t.charcap;
              text(' ');
              t.npc.charisma -= t.temprefund;
              text(' ');
              s.pt_will += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.maxstamina > t.stamcap) {
              text(' ');
              t.temprefund = t.npc.maxstamina;
              text(' ');
              t.temprefund -= t.stamcap;
              text(' ');
              t.npc.maxstamina -= t.temprefund;
              text(' ');
              s.pt_phys += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.melee > t.meleecap) {
              text(' ');
              t.temprefund = t.npc.melee;
              text(' ');
              t.temprefund -= t.meleecap;
              text(' ');
              t.npc.melee -= t.temprefund;
              text(' ');
              s.pt_war += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.ranged > t.rangedcap) {
              text(' ');
              t.temprefund = t.npc.ranged;
              text(' ');
              t.temprefund -= t.rangedcap;
              text(' ');
              t.npc.ranged -= t.temprefund;
              text(' ');
              s.pt_war += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.aca > t.skillcap) {
              text(' ');
              t.temprefund = t.npc.aca;
              text(' ');
              t.temprefund -= t.skillcap;
              text(' ');
              t.npc.aca -= t.temprefund;
              text(' ');
              s.pt_edu += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.tech > t.skillcap) {
              text(' ');
              t.temprefund = t.npc.tech;
              text(' ');
              t.temprefund -= t.skillcap;
              text(' ');
              t.npc.tech -= t.temprefund;
              text(' ');
              s.pt_edu += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.med > t.skillcap) {
              text(' ');
              t.temprefund = t.npc.med;
              text(' ');
              t.temprefund -= t.skillcap;
              text(' ');
              t.npc.med -= t.temprefund;
              text(' ');
              s.pt_edu += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.admin > t.admincap) {
              text(' ');
              t.temprefund = t.npc.admin;
              text(' ');
              t.temprefund -= t.admincap;
              text(' ');
              t.npc.admin -= t.temprefund;
              text(' ');
              s.pt_edu += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.acro > t.npc.dex) {
              text(' ');
              t.temprefund = t.npc.acro;
              text(' ');
              t.temprefund -= t.npc.dex;
              text(' ');
              t.npc.acro -= t.temprefund;
              text(' ');
              s.pt_phys += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.dancing > t.npc.dex) {
              text(' ');
              t.temprefund = t.npc.dancing;
              text(' ');
              t.temprefund -= t.npc.dex;
              text(' ');
              t.npc.dancing -= t.temprefund;
              text(' ');
              s.pt_phys += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.per > t.skillcap) {
              text(' ');
              t.temprefund = t.npc.per;
              text(' ');
              t.temprefund -= t.skillcap;
              text(' ');
              t.npc.per -= t.temprefund;
              text(' ');
              s.pt_will += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.garden > t.skillcap) {
              text(' ');
              t.temprefund = t.npc.garden;
              text(' ');
              t.temprefund -= t.skillcap;
              text(' ');
              t.npc.garden -= t.temprefund;
              text(' ');
              s.pt_sur += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.domestic > t.skillcap) {
              text(' ');
              t.temprefund = t.npc.domestic;
              text(' ');
              t.temprefund -= t.skillcap;
              text(' ');
              t.npc.domestic -= t.temprefund;
              text(' ');
              s.pt_dis += t.temprefund;
              text(' ');
            }
            text(' ');
            if (t.npc.survival > t.skillcap) {
              text(' ');
              t.temprefund = t.npc.survival;
              text(' ');
              t.temprefund -= t.skillcap;
              text(' ');
              t.npc.survival -= t.temprefund;
              text(' ');
              s.pt_sur += t.temprefund;
              text(' ');
            }
            text(' ');
          }
          el('div', { class: 'row center' }, () => {
            el('div', { class: 'resholderbig tex13px' }, () => {
              html('<strong>COMBAT</strong><br>');
              show(s.pt_war, '$pt_war');
            });
            el('div', { class: 'resholderbig tex13px' }, () => {
              html('<strong>PHYSICAL</strong><br>');
              show(s.pt_phys, '$pt_phys');
            });
            el('div', { class: 'resholderbig tex13px' }, () => {
              html('<strong>DISCIPLINE</strong><br>');
              show(s.pt_dis, '$pt_dis');
            });
            el('div', { class: 'resholderbig tex13px' }, () => {
              html('<strong>FREE THINKING</strong><br>');
              show(s.pt_will, '$pt_will');
            });
          });
          el('div', { class: 'row center' }, () => {
            el('div', { class: 'resholderbig tex13px' }, () => {
              html('<strong>MENTAL</strong><br>');
              show(s.pt_int, '$pt_int');
            });
            el('div', { class: 'resholderbig tex13px' }, () => {
              html('<strong>EDUCATION</strong><br>');
              show(s.pt_edu, '$pt_edu');
            });
            el('div', { class: 'resholderbig tex13px' }, () => {
              html('<strong>ADVENTURE</strong><br>');
              show(s.pt_sur, '$pt_sur');
            });
            el('div', { class: 'resholderbig tex13px' }, () => {
              html('<strong>VIEW CAPS</strong><br>');
              hovertip(
                () => {
                  html('<center>- SKILL &amp; ATTRIBUTE CAPS -</center><br><strong>strength:</strong> ');
                  show(t.strcap, '_strcap');
                  html('.<br><strong>dexterity:</strong> ');
                  show(t.dexcap, '_dexcap');
                  html('.<br><strong>stamina:</strong> ');
                  show(t.stamcap, '_stamcap');
                  html('.<br><strong>intelligence:</strong> ');
                  show(t.intcap, '_intcap');
                  html('.<br><strong>willpower:</strong> ');
                  show(t.willcap, '_willcap');
                  html('.<br><strong>discipline:</strong> ');
                  show(t.discap, '_discap');
                  html('.<br><br><strong>kindness:</strong> None.<br><strong>charisma:</strong> ');
                  show(t.charcap, '_charcap');
                  html('.<br><strong>respect:</strong> None.<br><strong>academics:</strong> ');
                  show(t.skillcap, '_skillcap');
                  html('.<br><strong>science:</strong> ');
                  show(t.skillcap, '_skillcap');
                  html('.<br><strong>medicine:</strong> ');
                  show(t.skillcap, '_skillcap');
                  html('.<br><strong>melee combat:</strong> ');
                  show(t.meleecap, '_meleecap');
                  html('.<br><strong>ranged combat:</strong> ');
                  show(t.rangedcap, '_rangedcap');
                  html('.<br><strong>administration:</strong> ');
                  show(t.admincap, '_admincap');
                  html('.<br><strong>acrobatics:</strong> ');
                  show(t.npc.dex, '_npc.dex');
                  html(' (DEX).<br><strong>dancing:</strong> ');
                  show(t.npc.dex, '_npc.dex');
                  html(' (DEX).<br><strong>performance:</strong> ');
                  show(t.skillcap, '_skillcap');
                  html('.<br><strong>gardening:</strong> ');
                  show(t.skillcap, '_skillcap');
                  html('.<br><strong>domestic:</strong> ');
                  show(t.skillcap, '_skillcap');
                  html('.<br><strong>survival:</strong> ');
                  show(t.skillcap, '_skillcap');
                  html('.<br>');
                },
                () => {
                  image(s.imgpath + 'Butt/questionsmall.png');
                },
              );
              text('    ');
              hovertip(
                () => {
                  html('<strong>INHERITED POTENTIAL BY GROUP</strong><br>');
                  show(t.raanaInheritance.groupsText, '_raanaInheritance.groupsText');
                },
                () => {
                  html(
                    '<span style="display:inline-block;width:18px;height:18px;line-height:18px;border:2px solid #651A1A;border-radius:50%;font-family:serif;font-weight:bold;font-size:15px;text-align:center;text-transform:none;vertical-align:middle;">' +
                      'i</span>',
                  );
                },
              );
            });
          });
          html('<br>');
          if (s.cccpskillpage === 1) {
            if (s.nurserystat === undefined) {
              text(' ');
              s.nurserystat = 1;
              text(' ');
            }
            el('div', { class: 'row nudge30right' }, () => {
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>STRENGTH</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.str >= 11) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.str -= s.nurserystat;
                          s.pt_phys += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.str, '_npc.str');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_phys >= s.nurserystat && t.npc.str < t.strcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.str += s.nurserystat;
                          s.pt_phys -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>DEXTERITY</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.dex >= 21) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.dex -= s.nurserystat;
                          s.pt_phys += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.dex, '_npc.dex');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_phys >= s.nurserystat && t.npc.dex < t.dexcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.dex += s.nurserystat;
                          s.pt_phys -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>STAMINA</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.maxstamina >= 11) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.maxstamina -= s.nurserystat;
                          s.pt_phys += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.maxstamina, '_npc.maxstamina');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_phys >= s.nurserystat && t.npc.maxstamina < t.stamcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.maxstamina += s.nurserystat;
                          s.pt_phys -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
            });
            html('<br>');
            el('div', { class: 'row nudge30right' }, () => {
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>INTELLIGENCE</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.int >= 16) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.int -= s.nurserystat;
                          s.pt_int += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.int, '_npc.int');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_int >= s.nurserystat && t.npc.int < t.intcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.int += s.nurserystat;
                          s.pt_int -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>WILLPOWER</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.willpower >= 11) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.willpower -= s.nurserystat;
                          s.pt_will += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.willpower, '_npc.willpower');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_will >= s.nurserystat && t.npc.willpower < t.willcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.willpower += s.nurserystat;
                          s.pt_will -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>DISCIPLINE</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.discipline >= 11) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.discipline -= s.nurserystat;
                          s.pt_dis += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.discipline, '_npc.discipline');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_dis >= s.nurserystat && t.npc.discipline < t.discap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.discipline += s.nurserystat;
                          s.pt_dis -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
            });
            html('<br>');
            el('div', { class: 'row nudge30right' }, () => {
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>KINDNESS</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.kind >= 41) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.kind -= s.nurserystat;
                          s.pt_will += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.kind, '_npc.kind');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_will >= s.nurserystat) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.kind += s.nurserystat;
                          s.pt_will -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>CHARISMA</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.charisma >= 11) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.charisma -= s.nurserystat;
                          s.pt_will += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.charisma, '_npc.charisma');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_will >= s.nurserystat && t.npc.charisma < t.charcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.charisma += s.nurserystat;
                          s.pt_will -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>RESPECT</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.respect >= s.nurserystat) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.respect -= s.nurserystat;
                          s.pt_will += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.respect, '_npc.respect');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_will >= s.nurserystat) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.respect += s.nurserystat;
                          s.pt_will -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
            });
            html('<br>');
            el('div', { class: 'row nudge30right' }, () => {
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>ACADEMICS</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.aca >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.aca -= s.nurserystat;
                          s.pt_edu += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.aca, '_npc.aca');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_edu >= s.nurserystat && t.npc.aca < t.skillcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.aca += s.nurserystat;
                          s.pt_edu -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
                html('<br>');
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>SCIENCE</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.tech >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.tech -= s.nurserystat;
                          s.pt_edu += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.tech, '_npc.tech');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_edu >= s.nurserystat && t.npc.tech < t.skillcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.tech += s.nurserystat;
                          s.pt_edu -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>MEDICINE</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.med >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.med -= s.nurserystat;
                          s.pt_edu += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.med, '_npc.med');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_edu >= s.nurserystat && t.npc.med < t.skillcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.med += s.nurserystat;
                          s.pt_edu -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
                html('<br>');
              });
            });
          }
          text('  ');
          if (s.cccpskillpage === 2) {
            el('div', { class: 'row nudge30right' }, () => {
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>MELEE COMBAT</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.melee >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.melee -= s.nurserystat;
                          s.pt_war += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.melee, '_npc.melee');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_war >= s.nurserystat && t.npc.melee < t.meleecap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.melee += s.nurserystat;
                          s.pt_war -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>RANGED COMBAT</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.ranged >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.ranged -= s.nurserystat;
                          s.pt_war += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.ranged, '_npc.ranged');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_war >= s.nurserystat && t.npc.ranged < t.rangedcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.ranged += s.nurserystat;
                          s.pt_war -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>ADMINISTRATION</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.admin >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.admin -= s.nurserystat;
                          s.pt_edu += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.admin, '_npc.admin');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_edu >= s.nurserystat && t.npc.admin < t.admincap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.admin += s.nurserystat;
                          s.pt_edu -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
            });
            html('<br>');
            el('div', { class: 'row nudge30right' }, () => {
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>ACROBATICS</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.acro >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.acro -= s.nurserystat;
                          s.pt_phys += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.acro, '_npc.acro');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_phys >= s.nurserystat && t.npc.acro < t.npc.dex) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.acro += s.nurserystat;
                          s.pt_phys -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>DANCING</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.dancing >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.dancing -= s.nurserystat;
                          s.pt_phys += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.dancing, '_npc.dancing');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_phys >= s.nurserystat && t.npc.dancing < t.npc.dex) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.dancing += s.nurserystat;
                          s.pt_phys -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>PERFORMANCE</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.per >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.per -= s.nurserystat;
                          s.pt_will += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.per, '_npc.per');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_will >= s.nurserystat && t.npc.per < t.skillcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.per += s.nurserystat;
                          s.pt_will -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
            });
            html('<br>');
            el('div', { class: 'row nudge30right' }, () => {
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>GARDENING</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.garden >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.garden -= s.nurserystat;
                          s.pt_sur += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.garden, '_npc.garden');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_sur >= s.nurserystat && t.npc.garden < t.skillcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.garden += s.nurserystat;
                          s.pt_sur -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
                html('<br>');
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>DOMESTIC</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.domestic >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.domestic -= s.nurserystat;
                          s.pt_dis += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.domestic, '_npc.domestic');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_dis >= s.nurserystat && t.npc.domestic < t.skillcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.domestic += s.nurserystat;
                          s.pt_dis -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
              });
              el('div', { class: 'resholderverybig' }, () => {
                html('<center><strong>SURVIVAL</strong></center>');
                el('div', { class: 'row ulexsmall padd20left padd20right' }, () => {
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (t.npc.survival >= 2) {
                      action(
                        () => {
                          text('-');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.survival -= s.nurserystat;
                          s.pt_sur += s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('-');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                  el('div', { class: 'resholder3 center' }, () => {
                    html('<div class="tex6px"><br></div>');
                    el('strong', {}, () => {
                      show(t.npc.survival, '_npc.survival');
                    });
                  });
                  el('div', { class: 'resholder3' }, () => {
                    html('<div class="tex4px"><br></div>');
                    if (s.pt_sur >= s.nurserystat && t.npc.survival < t.skillcap) {
                      action(
                        () => {
                          text('+');
                          show(s.nurserystat, '$nurserystat');
                        },
                        () => {
                          goto('CCCP');
                          t.npc.survival += s.nurserystat;
                          s.pt_sur -= s.nurserystat;
                        },
                      );
                    } else {
                      el('p', { class: 'ulexsmallused' }, () => {
                        text('+');
                        show(s.nurserystat, '$nurserystat');
                      });
                    }
                  });
                });
                html('<br>');
              });
            });
            html('<br><div class="row nudge30right"> <div class="resholderverybig">  </div> </div>');
          }
          html('<br><br>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'resholderbig' }, () => {
              el('div', { class: 'ulsmall' }, () => {
                if (s.nurserystat >= 2) {
                  action('+1 (stats)', () => {
                    goto('CCCP');
                    s.nurserystat = 1;
                  });
                } else {
                  html('<p class="ulsmallused">+1 (stats)</p>');
                }
              });
            });
            el('div', { class: 'resholderbig' }, () => {
              el('div', { class: 'ulsmall' }, () => {
                action('next page', () => {
                  goto('CCCP');
                  if (s.cccpskillpage === 1) {
                    s.cccpskillpage = 2;
                  } else {
                    s.cccpskillpage = 1;
                  }
                });
              });
            });
            el('div', { class: 'resholderbig' }, () => {
              el('div', { class: 'ulsmall' }, () => {
                if (s.nurserystat <= 1) {
                  action('+5 (stats)', () => {
                    goto('CCCP');
                    s.nurserystat = 5;
                  });
                } else {
                  html('<p class="ulsmallused">+5 (stats)</p>');
                }
              });
            });
          });
          el('div', { class: 'storybottom ul' }, () => {
            action('confirm and exit', () => {
              text('  ');
              setup.raanaApplyInbredEffectsV14(t.npc);
              text(' ');
              goto('Nursery2');
              text(' ');
              delete s.addingnpc;
              text(' ');
              delete s.inherit;
              text(' ');
              delete s.cccptraitpage;
              text(' ');
              delete s.cccpskillpage;
              text(' ');
            });
          });
        });
        el('div', { class: 'introleft' }, () => {
          html('<div class="headsign">BIO</div>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft' }, () => {
              el('div', { class: 'left tex15px' }, () => {
                html('<strong>Name:</strong> ');
                show(t.npc.girlname, '_npc.girlname');
                text(' ');
                show(t.npc.last, '_npc.last');
                html('<br><strong>Age:</strong> ');
                show(t.npc.age, '_npc.age');
                html('<br>');
                t.body = t.npc.orgbody;
                html('<strong>Adult Body:</strong> ');
                if (t.body === 1) {
                  text('Very petite');
                }
                if (t.body === 2) {
                  text('Petite');
                }
                if (t.body === 3) {
                  text('Normal');
                }
                if (t.body === 4) {
                  if (t.npc.str >= 70) {
                    text('Well-built');
                  } else {
                    text('Curvy');
                  }
                }
                if (t.body === 5) {
                  if (t.npc.str >= 70) {
                    text('Muscular');
                  } else {
                    text('Plump');
                  }
                }
                if (t.body === 6) {
                  text('Normal');
                }
                if (t.body === 7) {
                  text('Muscular');
                }
                if (t.body === 8) {
                  text('Herculean');
                }
                if (t.body === 9) {
                  text('Titan');
                }
                html('<br><br><strong>INHERITED STATS</strong><br><strong>Beauty:</strong> ');
                show(t.npc.beauty, '_npc.beauty');
                html('<br><strong>Corruption:</strong> ');
                show(t.npc.likesadist, '_npc.likesadist');
              });
              html('<br><div class="tex5px"><br></div>');
              el('div', { class: 'nudge30right' }, () => {
                el('div', { class: 'signvendor' }, () => {
                  hovertip('next page', () => {
                    action('available traits', () => {
                      goto('CCCP');
                      if (s.cccptraitpage === 1) {
                        s.cccptraitpage = 2;
                      } else {
                        s.cccptraitpage = 1;
                      }
                    });
                  });
                  html('<br><div class="tex5px"><br></div>');
                  show(s.avatraits, '$avatraits');
                  text('/6');
                });
                html('<div class="tex5px"><br></div>');
                el('div', { class: 'ulsmall' }, () => {
                  if (s.cccptraitpage === 1) {
                    text(' ');
                    if (t.npc.traitvanilla <= 0 && s.avatraits >= 1) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 0.');
                        },
                        () => {
                          link('vanilla', 'CCCP', () => {
                            t.npc.traitvanilla = 100;
                            s.avatraits -= 1;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitdom <= 0 && s.avatraits >= 1) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 0.');
                        },
                        () => {
                          link('dominant', 'CCCP', () => {
                            t.npc.traitdom = 100;
                            s.avatraits -= 1;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitextro <= 30 && s.avatraits >= 1 && s.pt_will >= 10) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 10 (Free thinking).');
                        },
                        () => {
                          link('extrovert', 'CCCP', () => {
                            t.npc.traitextro = 100;
                            s.avatraits -= 1;
                            s.pt_will -= 10;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitfem <= 30 && s.avatraits >= 1 && t.npc.sex === 0) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Bonus:</strong> +10 (Free thinking).');
                        },
                        () => {
                          link('feminist', 'CCCP', () => {
                            t.npc.traitfem = 100;
                            s.avatraits -= 1;
                            s.pt_will += 10;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitnerd <= 30 && s.avatraits >= 1 && s.pt_edu >= 15) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 15 (Education).');
                        },
                        () => {
                          link('nerd', 'CCCP', () => {
                            t.npc.traitnerd = 100;
                            s.avatraits -= 1;
                            s.pt_edu -= 15;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitperf <= 50 && s.avatraits >= 1 && s.pt_int >= 25) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 25 (Mental).');
                        },
                        () => {
                          link('perfectionist', 'CCCP', () => {
                            t.npc.traitperf = 100;
                            s.avatraits -= 1;
                            s.pt_int -= 25;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitstarlet <= 50 && s.avatraits >= 1 && s.pt_will >= 25) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 25 (Free thinking).');
                        },
                        () => {
                          link('starlet ', 'CCCP', () => {
                            t.npc.traitstarlet = 100;
                            s.avatraits -= 1;
                            s.pt_will -= 25;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (
                      t.npc.traitmental <= 0 &&
                      s.avatraits >= 1 &&
                      t.npc.int <= 39 &&
                      t.npc.aca <= 39 &&
                      t.npc.tech <= 39
                    ) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Bonus:</strong> +40 (Physical).');
                        },
                        () => {
                          link('mentally cha.', 'CCCP', () => {
                            t.npc.traitmental = 100;
                            s.avatraits -= 1;
                            s.pt_phys += 40;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitscav <= 50 && s.avatraits >= 1 && s.pt_sur >= 30) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 30 (Adventure).');
                        },
                        () => {
                          link('scavenger', 'CCCP', () => {
                            t.npc.traitscav = 100;
                            s.avatraits -= 1;
                            s.pt_sur -= 30;
                          });
                        },
                      );
                    }
                    text(' ');
                  } else {
                    text('  ');
                    if (t.npc.traitbrat <= 0 && s.avatraits >= 1) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 0.');
                        },
                        () => {
                          link('bratty', 'CCCP', () => {
                            t.npc.traitbrat = 100;
                            s.avatraits -= 1;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traittech <= 50 && s.avatraits >= 1 && s.pt_edu >= 25) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 25 (Education).');
                        },
                        () => {
                          link('techie', 'CCCP', () => {
                            t.npc.traittech = 100;
                            s.avatraits -= 1;
                            s.pt_edu -= 25;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitwild <= 50 && s.avatraits >= 1 && s.pt_sur >= 20) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 20 (Adventure).');
                        },
                        () => {
                          link('wild born', 'CCCP', () => {
                            t.npc.traitwild = 100;
                            s.avatraits -= 1;
                            s.pt_sur -= 20;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitwork <= 50 && s.avatraits >= 1 && s.pt_dis >= 35) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 35 (Discipline).');
                        },
                        () => {
                          link('workaholic', 'CCCP', () => {
                            t.npc.traitwork = 100;
                            s.avatraits -= 1;
                            s.pt_dis -= 35;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (s.avatraits >= 1 && s.pt_will >= 10 && t.npc.traitpure === 50) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 10 (Free thinking).');
                        },
                        () => {
                          link('Malevolent', 'CCCP', () => {
                            t.npc.traitpure = 0;
                            s.avatraits -= 1;
                            s.pt_will -= 10;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (s.avatraits >= 1 && t.npc.traitpure === 50) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 0.');
                        },
                        () => {
                          link('Pure', 'CCCP', () => {
                            t.npc.traitpure = 100;
                            s.avatraits -= 1;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (s.avatraits >= 1 && s.pt_war >= 50 && (t.npc.traitber === undefined || t.npc.traitber === 0)) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 50 (Combat).');
                        },
                        () => {
                          link('berserker', 'CCCP', () => {
                            t.npc.traitber = 100;
                            s.avatraits -= 1;
                            s.pt_war -= 50;
                            s.kidber = true;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitaggro <= 50 && s.avatraits >= 1 && s.pt_war >= 30) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 30 (Combat).');
                        },
                        () => {
                          link('bloodthirsty', 'CCCP', () => {
                            t.npc.traitaggro = 100;
                            s.avatraits -= 1;
                            s.pt_war -= 30;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitbrawler <= 50 && s.avatraits >= 1 && s.pt_war >= 30) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 30 (Combat).');
                        },
                        () => {
                          link('brawler', 'CCCP', () => {
                            t.npc.traitbrawler = 100;
                            s.avatraits -= 1;
                            s.pt_war -= 30;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitcrack <= 0 && s.avatraits >= 1 && s.pt_war >= 60) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 60 (Combat).');
                        },
                        () => {
                          link('crackshot', 'CCCP', () => {
                            t.npc.traitcrack = 100;
                            s.avatraits -= 1;
                            s.pt_war -= 60;
                          });
                        },
                      );
                    }
                    text(' ');
                    if (t.npc.traitwarrior <= 50 && s.avatraits >= 1 && s.pt_war >= 35) {
                      html('<div class="tex2px"><br></div>');
                      hovertip(
                        () => {
                          html('<strong>Cost:</strong> 35 (Combat).');
                        },
                        () => {
                          link('warrior', 'CCCP', () => {
                            t.npc.traitwarrior = 100;
                            s.avatraits -= 1;
                            s.pt_war -= 35;
                          });
                        },
                      );
                    }
                    text(' ');
                  }
                });
              });
              el('div', { class: 'bottomsmall ulsmall' }, () => {
                action('next page', () => {
                  goto('CCCP');
                  if (s.cccptraitpage === 1) {
                    s.cccptraitpage = 2;
                  } else {
                    s.cccptraitpage = 1;
                  }
                });
              });
            });
            el('div', { class: 'vendorleft' }, () => {
              el('div', { class: 'boxholder' }, () => {
                t.dir = 'Av' + t.npc.girlid;
                if (t.npc.girlid >= 100) {
                  t.dir = 'AvRan/Av' + t.npc.girlid;
                }
                image(s.imgpath + '' + t.dir + '/troop_kid.png');
              });
              el('div', { class: 'ulsmall' }, () => {
                action('change', () => {
                  text('  ');
                  s.kidresult = t.npc.girlid;
                  text(' ');
                  if (s.kidarray === undefined || s.kidarray < 13) {
                    text(' ');
                    s.kidarray = [];
                    text(' ');
                    s.kidarray.push(102);
                    text(' ');
                    s.kidarray.push(103);
                    text(' ');
                    s.kidarray.push(107);
                    text(' ');
                    s.kidarray.push(109);
                    text(' ');
                    s.kidarray.push(110);
                    text(' ');
                    s.kidarray.push(124);
                    text(' ');
                    s.kidarray.push(126);
                    text(' ');
                    s.kidarray.push(132);
                    text(' ');
                    s.kidarray.push(136);
                    text(' ');
                    s.kidarray.push(137);
                    text(' ');
                    s.kidarray.push(166);
                    text(' ');
                    s.kidarray.push(170);
                    text(' ');
                    s.kidarray.push(184);
                    text(' ');
                    s.kidlength = s.kidarray.length;
                    text(' ');
                    s.kidlength -= 1;
                    text(' ');
                  }
                  text(' ');
                  s.kidnum = s.kidarray.indexOf(s.kidresult);
                  text('  ');
                  if (t.npc.sex === 0) {
                    text(' ');
                    s.kidnum += 1;
                    text(' ');
                    if (s.kidnum > s.kidlength) {
                      text(' ');
                      s.kidnum = 0;
                      text(' ');
                    }
                    text(' ');
                    s.kidresult = s.kidarray[s.kidnum];
                    text(' ');
                    t.npc.girlid = s.kidresult;
                    text(' ');
                  } else {
                    text(' ');
                    if (t.npc.girlid === 309) {
                      text(' ');
                      t.npc.girlid = 300;
                      text(' ');
                    } else {
                      text(' ');
                      t.npc.girlid += 1;
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  goto('CCCP');
                  text('  ');
                });
              });
              html(
                '<br><div class="tex6px"><br></div><div class="signvendor">traits</div><div class="tex5px"><br></div>',
              );
              el('div', { class: 'ulsmall' }, () => {
                if (t.npc.traitvanilla >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('vanilla', 'CCCP', () => {
                    t.npc.traitvanilla = 0;
                    s.avatraits += 1;
                  });
                }
                text(' ');
                if (t.npc.traitber >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('berserker', 'CCCP', () => {
                    t.npc.traitber = 0;
                    s.avatraits += 1;
                    s.pt_war += 50;
                    s.kidber = false;
                  });
                }
                text(' ');
                if (t.npc.traitaggro >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('bloodthirsty', 'CCCP', () => {
                    t.npc.traitaggro = 50;
                    s.avatraits += 1;
                    s.pt_war += 30;
                  });
                }
                text(' ');
                if (t.npc.traitbrat >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('bratty', 'CCCP', () => {
                    t.npc.traitbrat = 0;
                    s.avatraits += 1;
                  });
                }
                text(' ');
                if (t.npc.traitbrawler >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('brawler', 'CCCP', () => {
                    t.npc.traitbrawler = 0;
                    s.avatraits += 1;
                    s.pt_war += 30;
                  });
                }
                text(' ');
                if (t.npc.traitcrack >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('crackshot', 'CCCP', () => {
                    t.npc.traitcrack = 0;
                    s.avatraits += 1;
                    s.pt_war += 60;
                  });
                }
                text(' ');
                if (t.npc.traitdom >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('dominant', 'CCCP', () => {
                    t.npc.traitdom = 0;
                    s.avatraits += 1;
                  });
                }
                text(' ');
                if (t.npc.traitextro >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('extrovert', 'CCCP', () => {
                    t.npc.traitextro = 30;
                    s.avatraits += 1;
                    s.pt_will += 10;
                  });
                }
                text(' ');
                if (t.npc.traitfem >= 100 && s.pt_will >= 10) {
                  html('<div class="tex2px"><br></div>');
                  link('feminist', 'CCCP', () => {
                    t.npc.traitfem = 0;
                    s.avatraits += 1;
                    s.pt_will -= 10;
                  });
                }
                text(' ');
                if (t.npc.traitfem >= 100 && s.pt_will <= 9) {
                  html('<div class="tex2px"><br></div><p class="ulsmallused">feminist</p>');
                }
                text(' ');
                if (t.npc.traitpure === 0) {
                  html('<div class="tex2px"><br></div>');
                  link('malevolent', 'CCCP', () => {
                    t.npc.traitpure = 50;
                    s.avatraits += 1;
                    s.pt_will += 10;
                  });
                }
                text(' ');
                if (t.npc.traitmental >= 100 && s.pt_phys >= 40) {
                  html('<div class="tex2px"><br></div>');
                  link('mentally cha.', 'CCCP', () => {
                    t.npc.traitmental = 0;
                    s.avatraits += 1;
                    s.pt_phys -= 40;
                  });
                }
                text(' ');
                if (t.npc.traitmental >= 100 && s.pt_phys <= 39) {
                  html('<div class="tex2px"><br></div><p class="ulsmallused">mentally cha.</p>');
                }
                text(' ');
                if (t.npc.traitnerd >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('nerd', 'CCCP', () => {
                    t.npc.traitnerd = 0;
                    s.avatraits += 1;
                    s.pt_edu += 15;
                  });
                }
                text(' ');
                if (t.npc.traitperf >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('perfectionist', 'CCCP', () => {
                    t.npc.traitperf = 50;
                    s.avatraits += 1;
                    s.pt_int += 25;
                  });
                }
                text(' ');
                if (t.npc.traitpure >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('pure', 'CCCP', () => {
                    t.npc.traitpure = 50;
                    s.avatraits += 1;
                  });
                }
                text(' ');
                if (t.npc.traitstarlet >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('starlet', 'CCCP', () => {
                    t.npc.traitstarlet = 0;
                    s.avatraits += 1;
                    s.pt_will += 25;
                  });
                }
                text(' ');
                if (t.npc.traitscav >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('scavenger', 'CCCP', () => {
                    t.npc.traitscav = 0;
                    s.avatraits += 1;
                    s.pt_sur += 30;
                  });
                }
                text(' ');
                if (t.npc.traittech >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('techie', 'CCCP', () => {
                    t.npc.traittech = 0;
                    s.avatraits += 1;
                    s.pt_edu += 25;
                  });
                }
                text(' ');
                if (t.npc.traitwork >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('workaholic', 'CCCP', () => {
                    t.npc.traitwork = 0;
                    s.avatraits += 1;
                    s.pt_dis += 35;
                  });
                }
                text(' ');
                if (t.npc.traitwarrior >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('warrior', 'CCCP', () => {
                    t.npc.traitwarrior = 0;
                    s.avatraits += 1;
                    s.pt_war += 35;
                  });
                }
                text(' ');
                if (t.npc.traitwild >= 100) {
                  html('<div class="tex2px"><br></div>');
                  link('wild born', 'CCCP', () => {
                    t.npc.traitwild = 0;
                    s.avatraits += 1;
                    s.pt_sur += 20;
                  });
                }
              });
            });
          });
        });
      });
      include('NewSounds');
    });
  });
}
