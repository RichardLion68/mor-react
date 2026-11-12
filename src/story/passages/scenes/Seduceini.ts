// Migrated from Twine passage "Seduceini" (tags: gray no-transition).
import { el, html, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'Seduceini', tags: ['gray', 'no-transition'] };

export default function p_Seduceini() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          if (s.wsex === 1) {
            t.showpreg = true;
          }
          text(' ');
          if (s.wsex === 1 && s.stopwife !== true) {
            text('  ');
            include('TempLoadActive');
            text(' ');
            include('WifeBack');
            text(' ');
            s.stopwife = true;
            text(' ');
          }
          s.bodykissround = 0;
          s.kissround = 0;
          s.caressround = 0;
          s.massageround = 0;
          s.boobfondleround = 0;
          s.lickround = 0;
          s.aggroround = 0;
          s.talkround = 0;
          html(
            '<div class="headsign">SEDUCING</div> How do you start your seduction? <br><br>By using <strong>' +
              'passionate</strong> kindness, hoping that ',
          );
          show(s.girlname, '$girlname');
          html(
            ' appreciates a loving hand, or with <strong>aggressive</strong>' +
              ' dominance, in an attempt to scare her into submission? <br><br> A <strong>casual</strong>' +
              " approach will make the least impact, but you'll also miss out on any potential bonuses that other ways might give. ",
          );
          if (s.scarefactor >= 1) {
            html('<br><br>');
            el('strong', {}, () => {
              el('em', {}, () => {
                text('You have scared or disgusted ');
                show(s.girlname, '$girlname');
                text(
                  ' in such a way that all persuasion attempts concerning sex and intimacy will be severely affected until the effect clears. (Remaining days: ',
                );
                show(s.scarefactor, '$scarefactor');
                html(').<strong><em> </em></strong>');
              });
            });
          }
          text(' ');
          if (s.masterfilth <= 19) {
            html(
              '<br><br><strong><em>Your bad hygiene has a negative effect on your attempts to seduce the girl!</em>' +
                '</strong> ',
            );
          }
        });
        el('div', { class: 'pic' }, () => {
          include('TalkTraits');
          s.pic = 0;
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            link('Passionate', 'Makeoutsimulator', () => {
              s.passionmake = true;
              s.aggromake = false;
              s.casualmake = false;
            });
            text(' ');
            link('Casual', 'Makeoutsimulator', () => {
              s.passionmake = false;
              s.aggromake = false;
              s.casualmake = true;
            });
            text(' ');
            if (s.cens === undefined) {
              text(' ');
              link('Rough', 'Makeoutsimulator', () => {
                s.aggromake = true;
                s.passionmake = false;
                s.casualmake = false;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            link('Cancel', 'Interact');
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
