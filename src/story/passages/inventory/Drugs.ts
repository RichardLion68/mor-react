// Migrated from Twine passage "Drugs" (tags: nobr no-transition gray).
import { action, el, html, include, link, popup, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Drugs', tags: ['nobr', 'no-transition', 'gray'] };

export default function p_Drugs() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.indrugs = true;
          if (s.drunk > 10) {
            s.drunk = 10;
          }
          if (s.ownadvoc === undefined) {
            s.ownadvoc = 0;
          }
          html('<div class="headsign">DRUGS &amp; STIMULANTS</div>');
          if (s.action === 0) {
            text(
              " You're able to consume various drugs, stimulants and other substances that can temporarily enhance your abilities, improve your performance or alter your state of mind. ",
            );
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.tookdrug === 1) {
            html(
              ' You place yourself behind your desk in the office and pour yourself two generous glasses of wine.  <br>' +
                '<br>' +
                ' The rich aroma fills your mouth as you take a long sip, allowing the warmth of the drink to settle in your chest.  <br>' +
                '<br>' +
                ' For a few moments, the burdens of the day seem a little lighter as you enjoy the fine vintage in the comfort of your private quarters. <br>' +
                '<br> Your <strong>Stamina Points (+2)</strong> has increased! ',
            );
            s.stampoints += 2;
            text(' ');
            addmins(12);
            text(' ');
            s.daycount += 2;
            text(' ');
          }
          text(' ');
          if (s.tookdrug === 2) {
            html(
              ' You place yourself on the couch in the living room and uncork a vial of Elixir of Serenity. <br>' +
                '<br>' +
                ' A few minutes after drinking the potion, a soothing sensation gradually spreads throughout your body. The tension in your muscles eases, your thoughts become clearer and the frustrations that once occupied your mind begin to fade. <br>' +
                '<br>' +
                ' After ten minutes, a sense of unearthly calm settles over you, making it easier to face the responsibilities of the day with a steady and composed mind. <br>' +
                '<br> Your <strong>Stamina Points (+25)</strong> has increased! <br><br><strong>' +
                'Temporary Disadvantage gained:</strong> Serenity (-5 combat damage). ',
            );
            s.stampoints += 25;
            text(' ');
            addmins(12);
            text(' ');
            s.daycount += 2;
            text(' ');
          }
          text('  ');
          if (s.boosting === true) {
            text(' ');
            include('BoostParam');
            html(
              ' The DX alkaloids pass your blood-brain barrier and immerse you completely after just a couple of seconds.  <br>' +
                "<br><strong>You're feeling tremendously refreshed!</strong>",
            );
            s.masterhealth += 100;
            s.stampoints += 30;
            s.tired = false;
            html(
              '<br><br><strong>STRENGTH:</strong> +20<br><strong>DEXTERITY:</strong> +20<br><strong>' +
                'STAMINA:</strong> +20<br><strong>Charm:</strong> +20<br><strong>Manipulate:</strong> +20<br><strong>' +
                'Stealth:</strong> +20<br><strong>Melee combat:</strong> +20<br><strong>Remaining doses:</strong> ',
            );
            show(s.ownbooster, '$ownbooster');
            html('.<br>');
          }
        });
        el('div', { class: 'pic' }, () => {
          html('<div class="headsign">AVAILABLE SUBSTANCES</div>');
          t.avail = 0;
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft ulsmall' }, () => {
              if (s.wine >= 0) {
                t.avail += 1;
                el('center', {}, () => {
                  html(
                    '<div class="tex16px"><strong>Wine</strong></div><div class="tex10px padd80left padd80right bold">' +
                      '<strong><hr></strong></div>',
                  );
                  if (s.wine >= 1) {
                    link('drink', 'Drugs', () => {
                      s.wine -= 1;
                      s.drunk += 3;
                      s.tookdrug = 1;
                    });
                  } else {
                    html('<p class="ulsmallused">drink</p>');
                  }
                  text(' ');
                  action('effects', () => {
                    text(' ');
                    t.drugs = 1;
                    text(' ');
                    s.tutorial = 385;
                    text('      ');
                    popup('QuestTexts');
                    text(' ');
                  });
                  html(' <strong>Remaining doses:</strong> ');
                  show(s.wine, '$wine');
                  html('.<br><strong>Drunken state:</strong> ');
                  show(s.drunk, '$drunk');
                  text('/10. ');
                });
                html('<br>');
              }
            });
            el('div', { class: 'vendorleft ulsmall' }, () => {
              if (s.ownbooster >= 1 || s.boosterdays >= 0) {
                t.avail += 1;
                el('center', {}, () => {
                  html(
                    '<div class="tex16px"><strong>Denaar-X</strong></div>' +
                      '<div class="tex10px padd80left padd80right bold"><strong><hr></strong></div>',
                  );
                  if (s.ownbooster >= 1) {
                    link('take', 'Drugs', () => {
                      s.boosting = true;
                    });
                  } else {
                    html('<p class="ulsmallused">take</p>');
                  }
                  text(' ');
                  action('effects', () => {
                    text(' ');
                    s.tutorial = 384;
                    text('      ');
                    popup('QuestTexts');
                    text(' ');
                  });
                  html(' <strong>Remaining doses:</strong> ');
                  show(s.ownbooster, '$ownbooster');
                  html('.<br><strong>Withdrawal:</strong> ');
                  if (s.boosterdays <= 0 || s.boosterdays === undefined) {
                    text('0');
                  } else {
                    show(s.boosterdays, '$boosterdays');
                  }
                  text(' days. ');
                });
                html('<br>');
              }
              el('center', {}, () => {
                html(
                  '<div class="tex16px"><strong>Elixir of Serenity</strong></div>' +
                    '<div class="tex10px padd80left padd80right bold"><strong><hr></strong></div>',
                );
                if (s.ownadvoc >= 1) {
                  link('take', 'Drugs', () => {
                    s.ownadvoc -= 1;
                    s.mctraitserene = 100;
                    s.tookdrug = 2;
                  });
                } else {
                  html('<p class="ulsmallused">drink</p>');
                }
                text(' ');
                action('effects', () => {
                  text(' ');
                  t.drugs = 2;
                  text(' ');
                  s.tutorial = 385;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                });
                html(' <strong>Remaining doses:</strong> ');
                show(s.ownadvoc, '$ownadvoc');
                html('.<br><strong>Withdrawal:</strong> None. ');
              });
              html('<br>');
            });
          });
          if (t.avail <= 0) {
            html('<br><center><strong>Your stash is currently empty!</strong></center>');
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
            text(' ');
            link('Return', 'Home', () => {
              s.action = 0;
            });
          });
          html('<div class="alt3"> <div class="interactbox"> </div> </div>');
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
        delete s.tookdrug;
      });
    });
  });
}
