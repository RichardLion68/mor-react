// Migrated from Twine passage "RaanaGarrisonYard" (tags: nobr gray).
import { action, capture, el, goto, html, link, print, s, setup, t, text, values } from '../../api';

export const meta = { name: 'RaanaGarrisonYard', tags: ['nobr', 'gray'] };

export default function p_RaanaGarrisonYard() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-garrison-layout-v1673' }, () => {
        el('div', { class: 'raana-garrison-left-v1673' }, () => {
          el('div', { class: 'raana-garrison-body-v1674' }, () => {
            html('<center><h3>- GARRISON TRAINING YARD -</h3></center><hr>');
            if (setup.raanaGarrisonYardBuiltV1646() !== true) {
              html(' The Training Yard has not been constructed.<br><br>');
              link('Return to Garrison', 'RaanaGarrison');
              text(' ');
            } else {
              html(
                '<div class="raana-garrison-scene-v1674">' +
                  'Training staves clatter against wooden posts. The packed earth bears the marks of countless drills, while instructors watch from the shade of the courtyard arcade.</div>' +
                  '<br><br><strong>Educator I:</strong> ',
              );
              t.teachers1 = setup.raanaGarrisonYardMembersV1646('teacher', 1);
              text(' ');
              if (t.teachers1.length > 0) {
                text(' ');
                print(t.teachers1[0].name);
                text(' ');
                action('Remove', () => {
                  setup.raanaGarrisonYardUnassignV1646('teacher', 1, t.teachers1[0].i);
                  goto('RaanaGarrisonYard');
                });
                text(' ');
              } else {
                text('Unassigned ');
                action('Assign', () => {
                  s.raanaYardChoiceRole = 'teacher';
                  s.raanaYardChoiceGroup = 1;
                  s.raanaYardChoicePage = 0;
                  goto('RaanaGarrisonYardChoose');
                });
              }
              html('<br><strong>Program I:</strong> ');
              print(setup.raanaGarrisonYardProgramDescriptionV1646(1));
              html('<br>');
              if (setup.raanaGarrisonYardProgramV1646(1) !== 'physical') {
                action('Physical', () => {
                  setup.raanaGarrisonYardSetProgramV1646(1, 'physical');
                  goto('RaanaGarrisonYard');
                });
              }
              text(' ');
              if (setup.raanaGarrisonYardProgramV1646(1) !== 'combat') {
                action('Combat', () => {
                  setup.raanaGarrisonYardSetProgramV1646(1, 'combat');
                  goto('RaanaGarrisonYard');
                });
              }
              text(' ');
              if (setup.raanaGarrisonYardProgramV1646(1) !== 'dexterity') {
                action('Dexterity', () => {
                  setup.raanaGarrisonYardSetProgramV1646(1, 'dexterity');
                  goto('RaanaGarrisonYard');
                });
              }
              html('<br><strong>Students I:</strong> ');
              print(setup.raanaGarrisonYardCountV1646('student', 1));
              text(' / 10 ');
              if (setup.raanaGarrisonYardCountV1646('student', 1) < 10) {
                text(' ');
                action('Enroll', () => {
                  s.raanaYardChoiceRole = 'student';
                  s.raanaYardChoiceGroup = 1;
                  s.raanaYardChoicePage = 0;
                  goto('RaanaGarrisonYardChoose');
                });
              }
              html('<br>');
              for (t.member1 of values(setup.raanaGarrisonYardMembersV1646('student', 1))) {
                text(' ');
                capture(['member1'], () => {
                  text(' ');
                  print(t.member1.name);
                  html(' <span class="opac">|</span> ');
                  action('Remove', () => {
                    setup.raanaGarrisonYardUnassignV1646('student', 1, t.member1.i);
                    goto('RaanaGarrisonYard');
                  });
                  html('<br>');
                });
              }
              html('<hr><strong>Educator II:</strong> ');
              t.teachers2 = setup.raanaGarrisonYardMembersV1646('teacher', 2);
              text(' ');
              if (t.teachers2.length > 0) {
                text(' ');
                print(t.teachers2[0].name);
                text(' ');
                action('Remove', () => {
                  setup.raanaGarrisonYardUnassignV1646('teacher', 2, t.teachers2[0].i);
                  goto('RaanaGarrisonYard');
                });
                text(' ');
              } else {
                text('Unassigned ');
                action('Assign', () => {
                  s.raanaYardChoiceRole = 'teacher';
                  s.raanaYardChoiceGroup = 2;
                  s.raanaYardChoicePage = 0;
                  goto('RaanaGarrisonYardChoose');
                });
              }
              html('<br><strong>Program II:</strong> ');
              print(setup.raanaGarrisonYardProgramDescriptionV1646(2));
              html('<br>');
              if (setup.raanaGarrisonYardProgramV1646(2) !== 'physical') {
                action('Physical', () => {
                  setup.raanaGarrisonYardSetProgramV1646(2, 'physical');
                  goto('RaanaGarrisonYard');
                });
              }
              text(' ');
              if (setup.raanaGarrisonYardProgramV1646(2) !== 'combat') {
                action('Combat', () => {
                  setup.raanaGarrisonYardSetProgramV1646(2, 'combat');
                  goto('RaanaGarrisonYard');
                });
              }
              text(' ');
              if (setup.raanaGarrisonYardProgramV1646(2) !== 'dexterity') {
                action('Dexterity', () => {
                  setup.raanaGarrisonYardSetProgramV1646(2, 'dexterity');
                  goto('RaanaGarrisonYard');
                });
              }
              html('<br><strong>Students II:</strong> ');
              print(setup.raanaGarrisonYardCountV1646('student', 2));
              text(' / 10 ');
              if (setup.raanaGarrisonYardCountV1646('student', 2) < 10) {
                text(' ');
                action('Enroll', () => {
                  s.raanaYardChoiceRole = 'student';
                  s.raanaYardChoiceGroup = 2;
                  s.raanaYardChoicePage = 0;
                  goto('RaanaGarrisonYardChoose');
                });
              }
              html('<br>');
              for (t.member2 of values(setup.raanaGarrisonYardMembersV1646('student', 2))) {
                text(' ');
                capture(['member2'], () => {
                  text(' ');
                  print(t.member2.name);
                  html(' <span class="opac">|</span> ');
                  action('Remove', () => {
                    setup.raanaGarrisonYardUnassignV1646('student', 2, t.member2.i);
                    goto('RaanaGarrisonYard');
                  });
                  html('<br>');
                });
              }
              html('<br>');
              link('Return to Garrison', 'RaanaGarrison');
              text(' ');
            }
          });
        });
        html('<div class="raana-garrison-right-v1673"><img src="Mods/HouseWars/titan/training_yard.png"></div>');
      });
    });
  });
}
