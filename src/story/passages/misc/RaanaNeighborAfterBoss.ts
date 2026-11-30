// Migrated from Twine passage "RaanaNeighborAfterBoss" (tags: nobr gray).
import { el, html, link, print, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaNeighborAfterBoss', tags: ['nobr', 'gray'] };

export default function p_RaanaNeighborAfterBoss() {
  setup.raanaNeighborEnsureV1600();
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-occupied-layout' }, () => {
        el('div', { class: 'raana-occupied-left' }, () => {
          html('<center><h3>- THE FIRST TITAN: AFTERMATH -</h3></center><hr>');
          if (s.raanaNeighbor.houseUnlocked === true && s.raanaNeighbor.boss === 0) {
            text(' ');
            t.raanaCaptain = setup.raanaNeighborGuardCaptainV1600();
            text(' ');
            t.raanaRescued = setup.raanaNeighborRescueKidnappedV1635();
            text(' ');
            el('strong', {}, () => {
              print(t.raanaCaptain.girlname);
              text(':');
            });
            html(
              " \"Wow, boss! Excellent work! We've cleared the rest of the building of this scum. We also found someone. Nina, the merchant's daughter. She's alive... barely. She refuses to speak. What do you want to do with her? One of my men will show you to her room.\" <br>" +
                '<br>',
            );
            if (t.raanaRescued.length > 0) {
              text(
                ' The guards also found and freed the Household captives taken during the previous Urban Titan raids: ',
              );
              el('strong', {}, () => {
                print(t.raanaRescued.join(', '));
              });
              html('. They have returned to their previous Household slots and can be assigned new work. <br><br>');
            }
            text(' ');
            el('strong', {}, () => {
              print(t.raanaCaptain.girlname);
              text(':');
            });
            html(
              ' "This building is a wreck. But if you provide the funds, we can turn it into a proper garrison, expand our forces and make sure this never happens again." <br>' +
                '<br>',
            );
            link('Return to Redhaven', 'Red', () => {
              s.break = true;
              s.music = 1;
            });
            text(' ');
          } else {
            html(" This report is available only after the First Titan's final defeat.<br><br>");
            link('Return to Redhaven', 'Red');
            text(' ');
          }
        });
        el('div', { class: 'raana-occupied-right' }, () => {
          if (s.raanaNeighbor.houseUnlocked === true && s.raanaNeighbor.boss === 0) {
            if (t.raanaRescued.length >= 2) {
              html('<img src="Mods/HouseWars/titan/liberata2.png">');
            } else if (t.raanaRescued.length === 1) {
              html('<img src="Mods/HouseWars/titan/liberata1.png">');
            } else {
              html('<img src="Mods/HouseWars/titan/guard_captain_rescued_girl.png">');
            }
          }
        });
      });
    });
  });
}
