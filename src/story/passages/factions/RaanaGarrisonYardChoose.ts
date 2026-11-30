// Migrated from Twine passage "RaanaGarrisonYardChoose" (tags: nobr gray).
import { action, capture, el, goto, html, link, print, s, setup, t, text, values } from '../../api';

export const meta = { name: 'RaanaGarrisonYardChoose', tags: ['nobr', 'gray'] };

export default function p_RaanaGarrisonYardChoose() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-garrison-layout-v1673' }, () => {
        el('div', { class: 'raana-garrison-left-v1673' }, () => {
          el('div', { class: 'raana-garrison-body-v1674' }, () => {
            html('<center><h3>- TRAINING YARD ASSIGNMENTS -</h3></center><hr>');
            if (setup.raanaGarrisonYardBuiltV1646() !== true) {
              html(' The Training Yard has not been constructed.<br><br>');
            } else if (
              (s.raanaYardChoiceGroup !== 1 && s.raanaYardChoiceGroup !== 2) ||
              (s.raanaYardChoiceRole !== 'teacher' && s.raanaYardChoiceRole !== 'student')
            ) {
              html(' Invalid assignment request.<br><br>');
            } else {
              html(' <strong>Select</strong> ');
              print(s.raanaYardChoiceRole);
              html(' <strong>for group</strong> ');
              print(s.raanaYardChoiceGroup);
              html('<br>');
              t.choices = setup.raanaGarrisonYardCandidatesV1646(s.raanaYardChoiceRole, s.raanaYardChoiceGroup);
              t.pages = Math.max(1, Math.ceil(t.choices.length / 12));
              if (
                s.raanaYardChoicePage === undefined ||
                s.raanaYardChoicePage < 0 ||
                s.raanaYardChoicePage >= t.pages
              ) {
                s.raanaYardChoicePage = 0;
              }
              if (t.choices.length === 0) {
                html('No eligible Household NPCs are currently available.<br>');
              } else {
                text(' ');
                for (t.candidate of values(
                  t.choices.slice(s.raanaYardChoicePage * 12, (s.raanaYardChoicePage + 1) * 12),
                )) {
                  text(' ');
                  capture(['candidate'], () => {
                    text(' ');
                    print(t.candidate.name);
                    text('   ');
                    action('Select', () => {
                      setup.raanaGarrisonYardAssignV1646(s.raanaYardChoiceRole, s.raanaYardChoiceGroup, t.candidate.i);
                      goto('RaanaGarrisonYard');
                    });
                    html('<br>');
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.raanaYardChoicePage > 0) {
                action('Previous', () => {
                  s.raanaYardChoicePage -= 1;
                  goto('RaanaGarrisonYardChoose');
                });
              }
              text(' Page ');
              print(s.raanaYardChoicePage + 1);
              text(' / ');
              print(t.pages);
              text(' ');
              if (s.raanaYardChoicePage < t.pages - 1) {
                action('Next', () => {
                  s.raanaYardChoicePage += 1;
                  goto('RaanaGarrisonYardChoose');
                });
              }
              html('<br>');
            }
            html('<br>');
            link('Return to Training Yard', 'RaanaGarrisonYard');
          });
        });
        html('<div class="raana-garrison-right-v1673"><img src="Mods/HouseWars/titan/training_yard.png"></div>');
      });
    });
  });
}
