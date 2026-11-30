// Migrated from Twine passage "RaanaLaraVaultPadV1697" (tags: nobr gray).
import { el, goto, html, include, link, print, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaLaraVaultPadV1697', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraVaultPadV1697() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          t.nogo = true;
          t.nomenu = true;
          t.nointer = true;
          html('<div class="headsign">SECURITY KEYPAD</div>');
          t.lq = setup.raanaLaraExpeditionV1697();
          if (t.lq && t.lq.expedition.step === 2) {
            text(' ');
            if (s.keypadbutt === true) {
              t.lqresult = setup.raanaLaraExpeditionKeyV1697(0, s.key);
              delete s.keypadbutt;
              delete s.key;
            }
            text(' ');
            if (t.lqresult === 'open' || t.lqresult === 'exit') {
              delete s.noclick;
              goto('RaanaLaraRedhavenV1697');
              text(' ');
            } else {
              el('div', { class: 'future' }, () => {
                el('center', {}, () => {
                  el('b', {}, () => {
                    if (t.lqresult === 'wrong') {
                      html('ACCESS DENIED - RESETTING CODE.<br>PLEASE TRY AGAIN.');
                    } else {
                      html('PLEASE ENTER ACCESS CODE.<br>PRESS ENTER TO EXECUTE.');
                    }
                  });
                  html('<br><br><br><br>');
                  el('h3', {}, () => {
                    el('b', {}, () => {
                      print((t.lq.expedition.entry + '____').slice(0, 4).split('').join(' - '));
                    });
                  });
                });
              });
            }
            text(' ');
          } else {
            delete s.noclick;
            link('Return', 'RaanaLaraRedhavenV1697');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (t.lq && t.lq.expedition.step === 2 && t.lqresult !== 'exit') {
            include('KeyPadAll');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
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
  delete s.takeloot;
}
