// Migrated from Twine passage "RaanaTitanKidnapped" (tags: nobr).
import { action, el, goto, html, include, link, print, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaTitanKidnapped', tags: ['nobr'] };

export default function p_RaanaTitanKidnapped() {
  t.kidNpc = null;
  if (s.raanaKidnapNpcKey !== undefined && s.npc[s.raanaKidnapNpcKey] !== undefined) {
    text(' ');
    t.kidNpc = s.npc[s.raanaKidnapNpcKey];
    text(' ');
  }
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      html('<center><h3>- KIDNAPPED BY THE URBAN TITANS -</h3></center>');
      if (t.kidNpc !== null && t.kidNpc.raanaTitanKidnapped === true) {
        el('center', {}, () => {
          el('strong', {}, () => {
            print(t.kidNpc.girlname);
            if (t.kidNpc.last !== undefined && t.kidNpc.last !== '') {
              text(' ');
              print(t.kidNpc.last);
            }
          });
        });
        html(
          '<br>' +
            " This Household member was carried away during the Urban Titans' assault on Redhaven North. She still occupies her Household slot, but is physically absent and cannot work, be assigned, sold, equipped or interacted with while held by the gang. <br>" +
            '<br>',
        );
        el('div', { class: 'ulsmall' }, () => {
          action('Abandon her to her fate', () => {
            text(' ');
            t.npc = t.kidNpc;
            text(' ');
            t.npc.raanaTitanKidnapped = false;
            text(' ');
            t.npc.raanaTitanAbandoned = true;
            text(' ');
            t.npc.state = 0;
            text(' ');
            t.npc.dayblock = 0;
            text(' ');
            setup.raanaNeighborForgetKidnappedV1607(t.npc.actnpc);
            text(' ');
            t.clearslot = t.npc.actnpc;
            t.clearslot += 1;
            text(' ');
            include('ClearSlot');
            text(' ');
            delete s.raanaKidnapNpcKey;
            delete s.raanaKidnapSlot;
            text(' ');
            goto('SMenu2');
            text(' ');
          });
        });
      } else {
        text(' The captive is no longer registered in your Household. ');
      }
      html('<div class="tex8px"><br></div>');
      el('div', { class: 'ulsmall' }, () => {
        link('Return', 'SMenu2', () => {
          s.raanaKidnapNpcKey = undefined;
          s.raanaKidnapSlot = undefined;
        });
      });
    });
  });
}
