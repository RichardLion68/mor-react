// Migrated from Twine passage "SGPD" (tags: nobr no-transition gray).
import { el, html, image, include, link, s, t, text } from '../../api';

export const meta = { name: 'SGPD', tags: ['nobr', 'no-transition', 'gray'] };

export default function p_SGPD() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 23;
          s.inside = true;
          include('GirlCheck');
          html('<div class="headsign">SG Police Department</div>');
          if (s.action === 0) {
            text(
              " You're standing in front of the proud Pre-Severance building of Hamilton's SGPD – a semi-fortress that barely escaped getting ground into dust by orbital bombardment during The Battle of Crystal Bridge back in 2405. ",
            );
            if (t.ellenhere === true && s.quest_ellen === 1) {
              html('<br><br><strong>Ellen:</strong> <em>Damn. I miss this place.</em> ');
            }
            text(' ');
          } else if (s.action === 1) {
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 0) {
            text(' ');
            image(s.imgpath + 'Interiors/sgpd.jpg');
            text(' ');
            s.action = 1;
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.quest_ai === 13 || s.quest_ai === 12) {
              text(' ');
              link('Regarding Amir', 'Scaving', () => {
                s.scaving = 79;
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_bro === 5) {
              text(' ');
              link('Regarding slave', 'Scaving', () => {
                s.scaving = 20;
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.quest_ellen === 1 && t.ellenhere === true) {
              text(' ');
              link('Regarding forgers', 'M3Scaving', () => {
                s.m3scaving = 9;
                s.adpos = 0;
                s.adpos2 = 0;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            link('Leave', 'Hamilton');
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
