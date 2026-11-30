// Migrated from Twine passage "ClassroomTeachingModeInfo" (tags: nobr).
import { html } from '../../api';

export const meta = { name: 'ClassroomTeachingModeInfo', tags: ['nobr'] };

export default function p_ClassroomTeachingModeInfo() {
  html(
    '<div id="wrapper2"> <center><h2><strong>TEACHING MODE</strong></h2></center> <hr>' +
      ' Teaching mode changes the raw learning roll and also performs separate daily character rolls. These rolls do not replace or modify the course-specific rolls. <br>' +
      '<br> <strong>LOVING</strong> <ul> <li>Main learning roll modifier: -10.</li> <li>' +
      'Common Discipline roll: none.</li> <li>Kindness: 15% chance of +1.</li> <li>' +
      'Willpower: 15% chance of +1.</li> <li>' +
      'Mode trait roll: 3% chance to increase Pure/Malevolent value (+1 toward Pure).</li> </ul> <strong>' +
      'NORMAL</strong> <ul> <li>Main learning roll modifier: +0.</li> <li>' +
      "Discipline: 10% chance of +1 while the student's Discipline is below the teacher's.</li> <li>" +
      'No Kindness or Willpower roll.</li> <li>' +
      'Mode trait roll: 3% chance. On success, one random numeric trait* already at 50-99 gains +1.</li>' +
      ' </ul> <strong>DISCIPLINE</strong> <ul> <li>Main learning roll modifier: +10.</li> <li>' +
      "Discipline: 20% chance of +1 while the student's Discipline is below the teacher's.</li> <li>" +
      'Kindness: 15% chance of -1.</li> <li>Willpower: 15% chance of -1.</li> <li>' +
      'Mode trait roll: 3% chance to decrease Pure/Malevolent value (-1 toward Malevolent).</li> </ul>' +
      ' All of these rolls are independent. If a selected course also trains Discipline, its Discipline roll can succeed on the same day as the teaching-mode Discipline roll. </div>',
  );
}
