// Migrated from Twine passage "RaanaStreetCriminalInfo" (tags: nobr gray).
import { html } from '../../api';

export const meta = { name: 'RaanaStreetCriminalInfo', tags: ['nobr', 'gray'] };

export default function p_RaanaStreetCriminalInfo() {
  html(
    '<div id="wrapper2"> <center><h2><strong>STREET CRIMINAL</strong></h2></center><hr>' +
      ' Only an NPC with <strong>Slave</strong> or <strong>Convict</strong>' +
      ' status can be assigned. The Street Criminal works from <strong>20:00 to 24:00</strong>' +
      ' and cannot be interacted with during the shift. <br><br> Daily income rolls from <strong>' +
      '50% to 150% of Survival</strong> (Survival contribution up to 130). <strong>Prosperity</strong>' +
      ' then multiplies the result from 75% at 0 Prosperity to 125% at 100 Prosperity. There is no final income cap. <br>' +
      '<br> <strong>Dexterity</strong> determines the chance of avoiding detection. <strong>' +
      'Control</strong>' +
      ' modifies that chance by up to 10 percentage points: low Control helps, high Control hinders. Escape chance can never exceed 99%, so there is always at least a 1% capture risk. If caught, the NPC becomes a <strong>' +
      'Convict</strong>' +
      ' but keeps this job, loses 1 Dexterity, 1 Stamina and 1 Strength; the Household loses 500 Influence and pays a $2,500 fine.<br>' +
      '<br>At Control 29 or lower, dangerous streets can also cause <strong>Health damage</strong>' +
      '. The danger increases as Control falls; Survival 60 or higher reduces the damage. Weapons and armor have no effect. <br>' +
      '<br>' +
      ' Each shift also has an independent 5% chance to raise Survival by 1, up to 130. The group makes one daily city-Control roll: each assigned Street Criminal adds 15% for -1, up to 50%, and 2% for -2, up to 5%. Either Control-loss result grants every assigned Street Criminal +1 Fame. </div>',
  );
}
