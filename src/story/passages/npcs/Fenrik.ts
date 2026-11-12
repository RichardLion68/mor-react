// Migrated from Twine passage "Fenrik" (tags: nobr no-transition gray).
import { el, html, image, include, link, s, t, text } from '../../api';

export const meta = { name: 'Fenrik', tags: ['nobr', 'no-transition', 'gray'] };

export default function p_Fenrik() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.isinfen = true;
          s.inside = true;
          html(
            '<div class="headsign">FENRIK\'S TAVERN <br> <div class="tex16px center padd10top"><strong>' +
              'FACTION HQ (BANDITS)</strong></div></div><div class="tex6px"><br></div>',
          );
          if (s.action === 0) {
            html(
              " You enter Fenrik's Tavern, a seedy, underground bar that offers drinks and warm beds for thirsty or tired freebooters - without asking questions. <br>" +
                '<br>' +
                " This is the main hub for raider activity in southern Ikaanos. Distributing guns and monetary aids at this location will negatively affect The Republic's <strong>" +
                'Control</strong> value. ',
            );
            s.action = 1;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          image(s.imgpath + 'Interiors/fenrik.jpg');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.mctraitlaw !== 100) {
              text(' ');
              link('Faction overview', 'Factions', () => {
                s.activefac = 7;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
      });
    });
  });
}
