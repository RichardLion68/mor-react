// Migrated from Twine passage "ClassroomCoursesInfo" (tags: nobr).
import { html } from '../../api';

export const meta = { name: 'ClassroomCoursesInfo', tags: ['nobr'] };

export default function p_ClassroomCoursesInfo() {
  html(
    '<div id="wrapper2"> <center><h2><strong>COURSES</strong></h2></center> <hr>' +
      " Each course performs independent rolls for its listed subjects/attributes. Each trained value is capped by the teacher's corresponding value. The listed core attribute also controls the teacher-quality modifier for all main rolls in that course. <br>" +
      '<br> <strong>DOMESTIC</strong> <ul> <li>Trains Domestic, Gardening and Discipline.</li> <li>' +
      'Core teacher attribute: Discipline.</li> <li>Trait focus: Perfectionist and Workaholic.</li> </ul>' +
      ' <strong>EDUCATION</strong> <ul> <li>Trains Science, Academics and Intelligence.</li> <li>' +
      'Core teacher attribute: Intelligence.</li> <li>Trait focus: Nerd and Techie.</li> </ul> <strong>' +
      'ADMINISTRATION</strong> <ul> <li>Trains Administration, Discipline and Intelligence.</li> <li>' +
      'Core teacher attribute: Intelligence.</li> <li>Trait focus: Perfectionist and Materialistic.</li>' +
      ' </ul> <strong>SURVIVAL</strong> <ul> <li>Trains Survival, Medicine and Dexterity.</li> <li>' +
      'Core teacher attribute: Dexterity.</li> <li>Trait focus: Scavenger and Jaeger.</li> </ul> <strong>' +
      'CORRUPTION</strong> <ul> <li>Trains Corruption, Oral and Charisma.</li> <li>' +
      'Core teacher attribute: Charisma.</li> <li>Trait focus: Exhibitionist and Perverted.</li> <li>' +
      'Cannot be taught in Loving mode.</li> </ul> </div>',
  );
}
