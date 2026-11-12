// Migrated from Twine passage "CumCat".
import { el, html, include, link, s, show, text } from '../../api';

export const meta = { name: 'CumCat', tags: [] };

export default function p_CumCat() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          s.hascummed = true;
          s.cumbuild = 0;
          s.arousal = 0;
          html('<div class="headsign">EJACULATION</div>');
          include('Libido');
          text(' ');
          if (s.hadoral === true) {
            text(' You pull up ');
            show(s.girlnames, '$girlnames');
            text(
              ' lifeless head and dump your load right in her face, splattering the poor girl with white, sticky semen that pours down on her chin and onto her belly. ',
            );
            s.coveredsemen = true;
            text(' ');
          }
          text(' ');
          if (s.hadanal === true) {
            text(' ');
            show(s.girlname, '$girlname');
            text(
              ' is like a lifeless doll - with her anus totally relaxed. You spray your semen inside her and fill up her bowls really good. When you pull out your throbbing penis, a rivulet of white semen trickles down her anal cavity.  ',
            );
          }
        });
        html('<div class="pic"> </div>');
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            link('Finish', 'Finishsex');
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
          });
          el('div', { class: 'alt3' }, () => {
            include('BondInt');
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
