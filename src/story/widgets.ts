// Date/time widgets migrated from the Twine "widget" passages. Call them like functions: addmins(30), time12hr(), date().
import { html, legacy, print, s, text } from './api';

export function addmins(...args: any[]) {
  s.gameDate.setMinutes(s.gameDate.getMinutes() + args[0]);
}

export function addhours(...args: any[]) {
  s.gameDate.setHours(s.gameDate.getHours() + args[0]);
}

export function adddays(...args: any[]) {
  s.gameDate.setHours(s.gameDate.getHours() + args[0] * 24);
}

export function date(...args: any[]) {
  print(
    String.format(
      '{1} {2}, {3}',
      GameDays[s.gameDate.getDay()],
      GameMonths[s.gameDate.getMonth()],
      s.gameDate.getDate(),
      s.gameDate.getFullYear(),
    ),
  );
}

export function year(...args: any[]) {
  print(
    String.format(
      '{3}',
      GameDays[s.gameDate.getDay()],
      GameMonths[s.gameDate.getMonth()],
      s.gameDate.getDate(),
      s.gameDate.getFullYear(),
    ),
  );
}

export function time12hr(...args: any[]) {
  if (s.gameDate.getHours() == 0) {
    text('12');
  } else if (s.gameDate.getHours() > 12) {
    print(s.gameDate.getHours() - 12);
  } else {
    print(s.gameDate.getHours());
  }
  text(':');
  if (s.gameDate.getMinutes() < 10) {
    text('0');
  }
  print(s.gameDate.getMinutes());
  text(' ');
  if (s.gameDate.getHours() >= 12) {
    text('PM');
  } else {
    text('AM');
  }
}

export function time24hr(...args: any[]) {
  if (s.gameDate.getHours() < 10) {
    text('0');
  }
  print(s.gameDate.getHours());
  text(':');
  if (s.gameDate.getMinutes() < 10) {
    text('0');
  }
  print(s.gameDate.getMinutes());
}

export function datetime(...args: any[]) {
  date();
  text(' ');
  time12hr();
  text(' (');
  time24hr();
  text(')');
}

/** Runs once at startup (top-level code that lived in the widget passages). */
export function init() {
  // from passage "GameClock"
  html('<br>');
  window.GameDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  window.GameMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  s.gameDate = new Date(2489, 1, 24, 22, 0);
  html(
    '<br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br>' +
      '<br><br><br><br><br>To advance the time 5 minutes in a passage, type ',
  );
  addmins(5);
  text(' somewhere into');
  // from passage "Swampy"
  // Legacy SugarCube script kept as-is (modernise when convenient):
  legacy(() => {});
}
