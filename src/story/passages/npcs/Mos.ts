// Migrated from Twine passage "Mos" (tags: gray nobr no-transition).
import { el, html, image, include, link, s, text } from '../../api';

export const meta = { name: 'Mos', tags: ['gray', 'nobr', 'no-transition'] };

export default function p_Mos() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 46;
          s.inside = true;
          html('<div class="headsign">MOSQUE OF IKAANOS</div>');
          if (s.action === 0) {
            text(
              ' You enter the great mosque of Ikaanos - a towering structure of wealth and beauty, widely known for its gold covered walls and rich collection of artifacts. ',
            );
            if (s.playmus !== true) {
              text(' ');
              s.rel8 = true;
              text(' ');
              s.playmus = true;
              text(' ');
            }
            html(
              '<br><br>' +
                " This is also the spiritual center of Raana's muslim faith since the exodus from Prometheus a century ago.  ",
            );
            s.action = 1;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          image(s.imgpath + 'Interiors/mosque.jpg');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.quest_catho9 === 1) {
              text(' ');
              if (s.credit >= 10000) {
                text(' ');
                link('catholic caravan', 'M3Scaving', () => {
                  s.m3scaving = 55;
                  s.adpos = 0;
                });
                text(' ');
              } else {
                html('<p class="usedpass">catholic caravan (insufficient influence! (10,000+))!</p>');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            link('Faction overview', 'Factions', () => {
              s.activefac = 18;
            });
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
