import { compileCourse } from '../lib/course';
import type { Course, CourseSource, Role, Side } from '../lib/types';
import { beatDanish } from './beat-danish';
import { beatEnglund } from './beat-englund';
import { beatStafford } from './beat-stafford';
import { caroKannAttack } from './caro-kann-attack';
import { danishGambit } from './danish-gambit';
import { englund } from './englund';
import { evansGambit } from './evans-gambit';
import { friedLiver } from './fried-liver';
import { italianTraps } from './italian-traps';
import { kingsIndian } from './kings-indian';
import { siberian } from './siberian';
import { smithMorra } from './smith-morra';
import { stafford } from './stafford';
import { traxler } from './traxler';
import { twoKnightsDefence } from './two-knights-defence';
import { waywardQueen } from './wayward-queen';

/** Order within a section is the order shown on the home page. */
export const COURSE_SOURCES: CourseSource[] = [
  // Attack with White
  friedLiver,
  evansGambit,
  danishGambit,
  smithMorra,
  caroKannAttack,
  // Counter-attack with Black
  traxler,
  stafford,
  englund,
  // Defend with Black
  twoKnightsDefence,
  waywardQueen,
  siberian,
  beatDanish,
  kingsIndian,
  // Defend with White
  beatStafford,
  italianTraps,
  beatEnglund,
];

export const COURSES: Course[] = COURSE_SOURCES.map(compileCourse);
export const COURSE_BY_ID = new Map(COURSES.map((c) => [c.id, c]));

export interface Section {
  id: string;
  title: string;
  blurb: string;
  side: Side;
  role: Role;
}

export const SECTIONS: Section[] = [
  {
    id: 'attack-white',
    title: 'Attack with White',
    blurb: 'Sharp starts that set problems from move four.',
    side: 'w',
    role: 'attack',
  },
  {
    id: 'attack-black',
    title: 'Counter-attack with Black',
    blurb: 'Gambits that turn the tables. Risky, and deadly at 1+0.',
    side: 'b',
    role: 'attack',
  },
  {
    id: 'defend-black',
    title: 'Defend with Black',
    blurb: 'Sound answers to the attacks you face most, and why they work.',
    side: 'b',
    role: 'defence',
  },
  {
    id: 'defend-white',
    title: 'Defend with White',
    blurb: 'Refute the bullet cheapos Black throws at you.',
    side: 'w',
    role: 'defence',
  },
];
