// Migrated from Twine passage "RaanaGarrisonMoveSlots" (tags: nobr gray).
import { action, el, goto, html, link, s, setup, show, text } from '../../api';

export const meta = { name: 'RaanaGarrisonMoveSlots', tags: ['nobr', 'gray'] };

export default function p_RaanaGarrisonMoveSlots() {
  text('   ');
  if (s.movepage === 3 && setup.raanaGarrisonDormLevelV1645() >= 1) {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholdermed' }, () => {
        el('center', {}, () => {
          el('strong', {}, () => {
            link(
              () => show(s.npcpage.name18, '$npcpage.name18'),
              'SMenu2',
              () => {
                s.npcpage.number = 18;
              },
            );
          });
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[137] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(137) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('137', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 137)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[138] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(138) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('138', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 138)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[139] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(139) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('139', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 139)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[140] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(140) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('140', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 140)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[141] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(141) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('141', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 141)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[142] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(142) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('142', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 142)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[143] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(143) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('143', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 143)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[144] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(144) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('144', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 144)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
      });
      el('div', { class: 'resholdermed' }, () => {
        el('center', {}, () => {
          el('strong', {}, () => {
            link(
              () => show(s.npcpage.name19, '$npcpage.name19'),
              'SMenu2',
              () => {
                s.npcpage.number = 19;
              },
            );
          });
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[145] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(145) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('145', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 145)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[146] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(146) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('146', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 146)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[147] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(147) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('147', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 147)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[148] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(148) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('148', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 148)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[149] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(149) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('149', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 149)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[150] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(150) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('150', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 150)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[151] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(151) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('151', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 151)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[152] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(152) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('152', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 152)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
      });
      el('div', { class: 'resholdermed' }, () => {
        el('center', {}, () => {
          el('strong', {}, () => {
            link(
              () => show(s.npcpage.name20, '$npcpage.name20'),
              'SMenu2',
              () => {
                s.npcpage.number = 20;
              },
            );
          });
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[153] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(153) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('153', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 153)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[154] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(154) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('154', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 154)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[155] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(155) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('155', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 155)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[156] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(156) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('156', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 156)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[157] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(157) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('157', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 157)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[158] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(158) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('158', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 158)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
        el('div', { class: 'row ulexsmall' }, () => {
          if (
            s.slot[159] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(159) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('159', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 159)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
          text(' ');
          if (
            s.slot[160] === 0 &&
            setup.raanaGarrisonDormSlotOpenV1645(160) &&
            !(s.activeslot >= 129 && s.activeslot <= 136)
          ) {
            action('160', () => {
              if (setup.raanaGarrisonMoveToV1645(s.activenpc, s.activeslot, 160)) {
                goto('SMenu2');
              }
            });
          } else {
            html('<p class="ulexsmallselect">(F)</p>');
          }
        });
      });
      html('<div class="resholdermed"></div>');
    });
  }
  text(' ');
}
