// Migrated from Twine passage "RaanaOccupiedCellar" (tags: nobr gray).
import { action, el, goto, html, link, s, setup, text } from '../../api';

export const meta = { name: 'RaanaOccupiedCellar', tags: ['nobr', 'gray'] };

export default function p_RaanaOccupiedCellar() {
  setup.raanaNeighborEnsureV1600();
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-occupied-layout' }, () => {
        el('div', { class: 'raana-occupied-left' }, () => {
          html('<center><h3>- CELLAR -</h3></center><hr>');
          if (s.raanaNeighbor.boss === 1) {
            text(' ');
            if (s.raanaNeighbor.cellarLooted !== true) {
              html(
                ' At the bottom of the stairs, cold air and the smell of mildew surround you. Beyond rows of empty shelves, a locked strongbox lies behind loose boards. You force it open and find 10,000 credits in cash and 50 gold bars.<br>' +
                  '<br>',
              );
              action('Take the treasure', () => {
                text(' ');
                s.raanaNeighbor.cellarLooted = true;
                text(' ');
                s.cash += 10000;
                s.gold += 50;
                text(' ');
                goto('RaanaOccupiedCellar');
                text(' ');
              });
              text(' ');
            } else {
              text('The cellar has already been looted.');
            }
            html('<br><br>');
            link('Back', 'RaanaOccupiedHouse');
            text(' ');
          } else {
            text('The building is no longer accessible. ');
            link('Return', 'Red');
          }
        });
        html('<div class="raana-occupied-right"><img src="Mods/HouseWars/titan/cell.png"></div>');
      });
    });
  });
}
