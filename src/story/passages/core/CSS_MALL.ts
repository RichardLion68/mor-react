// Migrated from Twine passage "CSS MALL".
import { el, html, image, include, s } from '../../api';

export const meta = { name: 'CSS MALL', tags: [] };

export default function p_CSS_MALL() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      html('<br>');
      el('div', { class: 'row' }, () => {
        html(
          '<br><div class="story"><br><br>set stuff here<br><br><div class="headsign">NAME OF LOCATION</div>' +
            '<br><br>Here goes texts, story and scripts that should be displayed.<br><br></div><br>',
        );
        el('div', { class: 'pic' }, () => {
          html('<br><br>');
          image(s.imgpath + 'Interiors/ZZ.jpg');
          html('<br><br>');
        });
        html('<br>');
      });
      html('<br>');
      el('div', { class: 'row' }, () => {
        html('<br>');
        el('div', { class: 'acts' }, () => {
          html('<br>');
          el('div', { class: 'alt1' }, () => {
            html('<br>');
            include('OptionsMain');
            html('<br>HERE GOES OPTIONS 1<br><br>');
          });
          html('<br><br>');
          el('div', { class: 'alt2' }, () => {
            html('<br>');
            include('OptionsOther');
            html('<br>HERE GOES OPTIONS 2<br><br><br>');
          });
          html('<br>');
          el('div', { class: 'alt3' }, () => {
            html('<br>');
            include('InteractStart');
            html('<br><br>');
          });
          html('<br><br>');
          el('div', { class: 'alt4' }, () => {
            html('<br>');
            include('OptionsETC');
            html('<br>');
          });
          html('<br><br>');
        });
        html('<br>');
      });
      html('<br><br>');
      el('div', { class: 'acts2' }, () => {
        html('<br><br>');
        el('div', { class: 'alt1b' }, () => {
          html('<br>');
          include('HealthSystem');
          html('<br>');
        });
        html('<br><br>');
        el('div', { class: 'alt2b' }, () => {
          html('<br>');
          include('StamSystem');
          html('<br>');
        });
        html('<br><br>');
        el('div', { class: 'alt3b' }, () => {
          html('<br>');
          include('Time');
          html('<br>');
        });
        html('<br><br>');
        el('div', { class: 'alt4b' }, () => {
          html('<br>');
          include('alt4');
          html('<br>');
        });
        html('<br><br>');
        el('div', { class: 'alt6b' }, () => {
          html('<br>');
          include('HomeGo');
          html('<br>');
        });
        html('<br><br>');
      });
      html('<br>');
    });
    html('<br>');
  });
  html('<br>');
}
