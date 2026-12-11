// Talking to the Spy Chief about the Spyder (reached from Talk > Ask > "About the Spyder"). Same page layout as Talk.
// Dialogue and what the chief knows: src/story/lib/spy-talk.ts.
import { el, html, include, link, s } from '../../api';
import { arc } from '../../lib/spy-spyder';
import { TALK_TOPICS, spyTalkBody } from '../../lib/spy-talk';

export const meta = { name: 'SpyChiefTalk', tags: ['no-transition', 'gray'] };

export default function p_SpyChiefTalk() {
  const topic = Number(s.spytalk) || 0;
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          s.intalk = true;
          html('<div class="headsign">TALK</div>');
          html('<br>');
          html(spyTalkBody(topic));
          html('<br>');
          if (topic === 0) {
            for (const tp of TALK_TOPICS) {
              link(tp.label, 'SpyChiefTalk', () => {
                s.spytalk = tp.id;
              });
              html(' ');
            }
          } else {
            link('Ask something else', 'SpyChiefTalk', () => {
              s.spytalk = 0;
            });
            html(' ');
            if (topic === 4 && arc()?.stage === 'hunt') {
              link('Open the Spyder file', 'SpyderHunt');
              html(' ');
            }
          }
        });
        el('div', { class: 'alt2' }, () => {
          include('OptionsOther');
          link('Back', 'Talk', () => {
            s.talk1 = true;
            s.action = 0;
            s.spytalk = 0;
          });
          html(' ');
          link('Stop talking', 'Interact', () => {
            s.intalk = false;
            s.freedslave = 0;
            s.spytalk = 0;
          });
        });
        el('div', { class: 'alt3' }, () => {
          include('InteractStart');
        });
        el('div', { class: 'alt4' }, () => {
          include('OptionsETC');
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
