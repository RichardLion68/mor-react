// Migrated from Twine passage "NewSounds".
import { audio, playlist, random, s, t, text, timed } from '../../api';

export const meta = { name: 'NewSounds', tags: [] };

export default function p_NewSounds() {
  text(' ');
  if (s.sounds === true) {
    text(' ');
    if (s.inside === true && s.weatherroll <= 3 && s.goin !== true && (s.music === 1 || s.music === 2)) {
      text(' ');
      audio(':playing', 'stop');
      text(' ');
      audio('stormin', 'loop', 'volume', 1.2, 'play');
      text(' ');
      s.goin = true;
      text(' ');
      delete s.goout;
      text(' ');
    }
    text(' ');
    if (
      s.inside === false &&
      s.weatherroll <= 3 &&
      s.goout !== true &&
      s.goin === true &&
      (s.music === 1 || s.music === 2)
    ) {
      text(' ');
      audio(':playing', 'stop');
      text(' ');
      audio('storm', 'loop', 'volume', 1, 'play');
      text(' ');
      s.goout = true;
      text(' ');
      delete s.goin;
      text(' ');
    }
    text(' ');
    if (s.comesfromload !== true) {
      text(' ');
      if (s.goout === true || s.goin === true) {
        text(' ');
        if (s.weatherroll >= 4) {
          text(' ');
          s.break = true;
          text(' ');
          delete s.goout;
          text(' ');
          delete s.goin;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.break === true && s.comesfromload !== true) {
      text(' ');
      audio(':playing', 'stop');
      text(' ');
      if (s.music === 1) {
        text(' ');
        if (s.weatherroll <= 3) {
          text(' ');
          audio('storm', 'loop', 'volume', 1, 'play');
          text(' ');
        }
        text(' ');
        if (s.weatherroll >= 4) {
          text(' ');
          playlist('playlist1', 'loop', 'volume', 1, 'play');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.music === 2) {
        text(' ');
        if (s.weatherroll <= 3) {
          text(' ');
          audio('storm', 'loop', 'volume', 1, 'play');
          text(' ');
        }
        text(' ');
        if (s.weatherroll >= 4) {
          text(' ');
          audio('audio9', 'loop', 'volume', 1.3, 'play');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.music === 3) {
        text(' ');
        audio('furry', 'loop', 'volume', 1, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 4) {
        text(' ');
        audio('market', 'loop', 'volume', 1, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 5) {
        text(' ');
        audio('horror1', 'loop', 'volume', 1.2, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 6) {
        text(' ');
        audio('cave2', 'loop', 'volume', 1, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 7) {
        text(' ');
        audio('humming', 'loop', 'volume', 1, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 9) {
        text(' ');
        audio('kymanto', 'loop', 'volume', 0.5, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 10) {
        text(' ');
        audio('industry', 'loop', 'volume', 1, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 11) {
        text(' ');
        audio('theatre', 'loop', 'volume', 1, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 12) {
        text(' ');
        audio('tavern', 'loop', 'volume', 0.7, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 13) {
        text(' ');
        audio('forest', 'loop', 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 14) {
        text(' ');
        audio('mystery', 'loop', 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 15) {
        text(' ');
        audio('horror2', 'loop', 'volume', 1.5, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 16) {
        text(' ');
        audio('temple', 'loop', 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 17) {
        text(' ');
        audio('woncombat', 'volume', 0.8, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 18) {
        text(' ');
        audio('ms', 'loop', 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 19) {
        text(' ');
        audio('msap', 'loop', 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 20) {
        text(' ');
        audio('audio11', 'loop', 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 21) {
        text(' ');
        audio('combat4', 'loop', 'volume', 0.5, 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 22) {
        text(' ');
        audio('spacehorror', 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 23) {
        text(' ');
        audio('horror3', 'loop', 'play');
        text(' ');
      }
      text(' ');
      if (s.music === 24) {
        text(' ');
        audio('greatcity', 'loop', 'play');
        text(' ');
      }
      text(' ');
      delete s.break;
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.effect === true) {
    text('  ');
    if (t.hit === 1) {
      text(' ');
      audio('sledgehit', 'play');
      text(' ');
    }
    text(' ');
    if (t.hit === 2) {
      text(' ');
      audio('staffhit', 'play');
      text(' ');
    }
    text(' ');
    if (s.lostcombat === true) {
      text(' ');
      audio('lostcombat', 'play');
      text(' ');
    }
    text(' ');
    if (s.city === true) {
      text(' ');
      audio('city', 'play');
      text(' ');
    }
    text(' ');
    if (s.stimmed === true) {
      text(' ');
      audio('stimmed', 'play');
      text(' ');
      delete s.stimmed;
      text(' ');
    }
    text(' ');
    if (s.bell === true) {
      text(' ');
      audio('door1', 'play');
      text(' ');
      delete s.bell;
      text(' ');
    }
    text(' ');
    if (s.gateopen === true) {
      text(' ');
      audio('gateopen', 'play');
      text(' ');
      delete s.gateopen;
      text(' ');
    }
    text(' ');
    if (s.hatch === true) {
      text(' ');
      audio('hatch', 'play');
      text(' ');
      delete s.hatch;
      text(' ');
    }
    text(' ');
    if (s.build === true) {
      text(' ');
      audio('build', 'play');
      text(' ');
    }
    text(' ');
    if (s.tear === true) {
      text(' ');
      audio('tear', 'play');
      text(' ');
    }
    text(' ');
    if (s.radiation === true) {
      text(' ');
      audio('radiation', 'play');
      text(' ');
    }
    text(' ');
    if (s.demolish === true) {
      text(' ');
      audio('demolish', 'play');
      text(' ');
    }
    text(' ');
    if (s.undress === true) {
      text(' ');
      audio('undress', 'play');
      text(' ');
    }
    text(' ');
    if (s.write === true) {
      text(' ');
      audio('write', 'play');
      text(' ');
      delete s.write;
      text(' ');
    }
    text(' ');
    if (s.applaud === true) {
      text(' ');
      audio('applaud', 'play');
      text(' ');
      delete s.applaud;
      text(' ');
    }
    text(' ');
    if (s.crowd === true) {
      text(' ');
      audio('crowd', 'play');
      text(' ');
      delete s.crowd;
      text(' ');
    }
    text(' ');
    if (s.plop === true) {
      text(' ');
      audio('plop', 'play');
      text(' ');
      delete s.plop;
      text(' ');
    }
    text(' ');
    if (s.monster === true) {
      text(' ');
      audio('monster', 'play');
      text(' ');
      delete s.monster;
      text(' ');
    }
    text(' ');
    if (s.epic === true) {
      text(' ');
      audio('epicbutt2', 'volume', 1.2, 'play');
      text(' ');
      delete s.epic;
      text(' ');
    }
    text(' ');
    if (s.msap === true) {
      text(' ');
      audio('msap', 'play');
      text(' ');
    }
    text(' ');
    if (s.jump === true) {
      text(' ');
      audio('jump', 'play');
      text(' ');
    }
    text(' ');
    if (s.mindmelt === true) {
      text(' ');
      audio('mindmelt', 'play');
      text(' ');
    }
    text(' ');
    if (s.voidbeast === true) {
      text(' ');
      audio('voidbeast', 'play');
      text(' ');
    }
    text(' ');
    if (s.voidbeast2 === true) {
      text(' ');
      audio('voidbeast2', 'play');
      text(' ');
    }
    text(' ');
    if (s.rifleshot === true) {
      text(' ');
      audio('riflefire', 'play');
      text(' ');
    }
    text(' ');
    if (s.crossbowshot === true) {
      text(' ');
      audio('crossbowfire', 'play');
      text(' ');
    }
    text('  ');
    if (s.startshowering === true) {
      text(' ');
      audio('shower', 'loop', 'play');
      text(' ');
    }
    text(' ');
    if (s.exitshower === true) {
      text(' ');
      audio('shower', 'stop');
      text(' ');
      audio('showerout', 'play');
      text(' ');
    }
    text('  ');
    if (s.dooropen1 === true) {
      text(' ');
      audio('dooropen1', 'play');
      text(' ');
      delete s.dooropen1;
      text(' ');
    }
    text(' ');
    if (s.dooropen2 === true) {
      text(' ');
      audio('dooropen2', 'play');
      text(' ');
      delete s.dooropen2;
      text(' ');
    }
    text(' ');
    if (s.lock === true) {
      text(' ');
      audio('lock', 'play');
      text(' ');
      delete s.lock;
      text(' ');
    }
    text(' ');
    if (s.elevator === true) {
      text(' ');
      audio('elevator', 'play');
      text(' ');
    }
    text(' ');
    if (s.clearthroat === true) {
      text(' ');
      audio('clearthroat', 'play');
      text(' ');
    }
    text(' ');
    if (s.opencomp === true) {
      text(' ');
      audio('opencomp', 'play');
      text(' ');
      delete s.opencomp;
      text(' ');
    }
    text(' ');
    if (s.seagulls === true) {
      text(' ');
      audio('seagulls', 'play');
      text(' ');
    }
    text(' ');
    if (s.keypadbutt === true) {
      text(' ');
      audio('keypadbutt', 'play');
      text(' ');
      delete s.keypadbutt;
      text(' ');
    }
    text(' ');
    if (s.eat === true) {
      text(' ');
      audio('eat', 'play');
      text(' ');
      delete s.eat;
      text(' ');
    }
    text(' ');
    if (s.monstergrowl2 === true) {
      text(' ');
      audio('monstergrowl2', 'play');
      text(' ');
    }
    text(' ');
    if (s.voidfiend === true) {
      text(' ');
      audio('voidfiend', 'play');
      text(' ');
    }
    text(' ');
    if (s.equip === true) {
      text(' ');
      audio('equip', 'play');
      text(' ');
    }
    text(' ');
    if (s.manhole === true) {
      text(' ');
      audio('manhole', 'play');
      text(' ');
      delete s.manhole;
      text(' ');
    }
    text(' ');
    if (s.complete === true) {
      text(' ');
      audio('complete', 'play');
      text(' ');
      delete s.complete;
      text(' ');
    }
    text(' ');
    if (s.spacehorror === true) {
      text(' ');
      audio('spacehorror', 'play');
      text(' ');
    }
    text(' ');
    if (s.paddle === true) {
      text(' ');
      audio('paddle', 'play');
      text(' ');
      delete s.paddle;
      text(' ');
    }
    text(' ');
    if (s.monstergrowl === true) {
      text(' ');
      audio('monstergrowl', 'play');
      text(' ');
    }
    text(' ');
    if (s.thump === true) {
      text(' ');
      timed('1s', () => {
        text(' ');
        audio('thump', 'volume', 1.5, 'play');
        text(' ');
      });
      text(' ');
      delete s.thump;
      text(' ');
    }
    text(' ');
    if (s.coffeesip === true) {
      text(' ');
      audio('coffeesip', 'volume', 1.5, 'play');
      text(' ');
      delete s.coffeesip;
      text(' ');
    }
    text(' ');
    if (s.trance === true) {
      text(' ');
      audio('trance', 'play');
      text(' ');
      delete s.trance;
      text(' ');
    }
    text(' ');
    if (s.fullfight === true) {
      text(' ');
      audio('fullfight', 'play');
      text(' ');
    }
    text(' ');
    if (s.relsound !== 1) {
      text(' ');
      if (s.rel4 === true) {
        text(' ');
        audio('rel4', 'play');
        text(' ');
        delete s.rel4;
        text(' ');
      }
      text(' ');
      if (s.rel5 === true) {
        text(' ');
        audio('rel5', 'play');
        text(' ');
        delete s.rel5;
        text(' ');
      }
      text(' ');
      if (s.rel8 === true) {
        text(' ');
        audio('rel8', 'play');
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.removebutt === true) {
      text(' ');
      audio('buy', 'play');
      text(' ');
      delete s.removebutt;
      text(' ');
      s.noclick = true;
      text(' ');
    }
    text('   ');
    if (s.openbook === true) {
      text(' ');
      audio('openbook', 'volume', 1.5, 'play');
      text(' ');
      delete s.openbook;
      text(' ');
    }
    text(' ');
    if (s.closebook === true) {
      text(' ');
      audio('closebook', 'volume', 1.5, 'play');
      text(' ');
      delete s.closebook;
      text(' ');
    }
    text(' ');
    if (s.booktrain === true) {
      text(' ');
      audio('booktrain', 'volume', 1.5, 'play');
      text(' ');
      delete s.booktrain;
      text(' ');
    }
    text(' ');
    if (s.firerange === true) {
      text(' ');
      audio('firerange', 'volume', 1.5, 'play');
      text(' ');
    }
    text(' ');
    if (s.alarmsound === true) {
      text(' ');
      audio('alarmsound', 'volume', 1.2, 'play');
      text(' ');
    }
    text(' ');
    if (s.noxipede === true) {
      text(' ');
      audio('noxipede', 'play');
      text(' ');
    }
    text(' ');
    if (s.softstair === true) {
      text(' ');
      audio('softstair', 'volume', 1.5, 'play');
      text(' ');
      delete s.softstair;
      text(' ');
    }
    text(' ');
    if (s.crash === true) {
      text(' ');
      audio('crash', 'volume', 1.2, 'play');
      text(' ');
      delete s.crash;
      text(' ');
    }
    text(' ');
    if (s.take >= 1 && s.take <= 2) {
      text(' ');
      audio('equip', 'volume', 1.5, 'play');
      text(' ');
      delete s.take;
      text(' ');
    }
    text(' ');
    if (s.take === 3) {
      text(' ');
      audio('equip2', 'volume', 1.5, 'play');
      text(' ');
      delete s.take;
      text(' ');
    }
    text(' ');
    if (s.take === 4) {
      text(' ');
      audio('equip3', 'volume', 3.8, 'play');
      text(' ');
      delete s.take;
      text(' ');
    }
    text(' ');
    if (s.take >= 5) {
      text(' ');
      audio('money', 'volume', 1.5, 'play');
      text(' ');
      delete s.take;
      text(' ');
    }
    text(' ');
    if (s.gunready === true) {
      text(' ');
      audio('gunready', 'volume', 1.5, 'play');
      text(' ');
      delete s.gunready;
      text(' ');
    }
    text(' ');
    if (s.meleeready === true) {
      text(' ');
      audio('meleeready', 'volume', 1.5, 'play');
      text(' ');
      delete s.meleeready;
      text(' ');
    }
    text(' ');
    if (s.knock === true) {
      text(' ');
      audio('knock', 'volume', 1.5, 'play');
      text(' ');
      delete s.knock;
      text(' ');
    }
    text(' ');
    if (s.hammerhit === true) {
      text(' ');
      audio('hammerhit', 'volume', 1.5, 'play');
      text(' ');
    }
    text(' ');
    if (s.prison === true) {
      text(' ');
      audio('prison', 'play');
      text(' ');
    }
    text(' ');
    if (s.swordhit2 === true) {
      text(' ');
      audio('swordhit2', 'play');
      text(' ');
    }
    text(' ');
    if (s.monsters === true) {
      text(' ');
      audio('monsters', 'volume', 1.5, 'play');
      text(' ');
      delete s.monsters;
      text(' ');
    }
    text(' ');
    if (s.goodhack === true) {
      text(' ');
      audio('goodhack', 'volume', 1.5, 'play');
      text(' ');
      delete s.goodhack;
      text(' ');
    }
    text(' ');
    if (s.failhack === true) {
      text(' ');
      audio('failhack', 'volume', 1.5, 'play');
      text(' ');
      delete s.failhack;
      text(' ');
    }
    text(' ');
    if (s.smith === true) {
      text(' ');
      audio('smith', 'play');
      text(' ');
      delete s.smith;
      text(' ');
    }
    text(' ');
    if (s.stairs === true) {
      text(' ');
      audio('stairs', 'play');
      text(' ');
      delete s.stairs;
      text(' ');
    }
    text(' ');
    if (s.arenacrowd === true) {
      text(' ');
      audio('arenacrowd', 'play');
      text(' ');
      delete s.arenacrowd;
      text(' ');
    }
    text(' ');
    if (s.zeph === true) {
      text(' ');
      audio('zeph', 'volume', 0.7, 'play');
      text(' ');
    }
    text(' ');
    if (s.stop === true) {
      text(' ');
      audio('stop', 'play');
      text(' ');
      delete s.stop;
      text(' ');
    }
    text(' ');
    if (s.boat === true) {
      text(' ');
      audio('boat', 'play');
      text(' ');
    }
    text(' ');
    if (s.crows === true) {
      text(' ');
      audio('crows', 'play');
      text(' ');
      delete s.crows;
      text(' ');
    }
    text(' ');
    if (s.resmanage === 1) {
      text(' ');
      audio('foodmake', 'play');
      text(' ');
    }
    text(' ');
    if (s.resmanage === 2 || s.resmanage === 3 || s.cut === true) {
      text(' ');
      audio('cloth', 'play');
      text(' ');
    }
    text(' ');
    if (s.resmanage >= 4) {
      text(' ');
      audio('equip2', 'volume', 1.5, 'play');
      text(' ');
    }
    text(' ');
    if (s.bath === true) {
      text(' ');
      audio('bath', 'play');
      text(' ');
      delete s.bath;
      text(' ');
    }
    text(' ');
    if (s.ouch6 === true) {
      text(' ');
      audio('ouch6', 'play');
      text(' ');
    }
    text(' ');
    if (s.ouch5 === true) {
      text(' ');
      audio('ouch5', 'play');
      text(' ');
    }
    text(' ');
    if (s.ouchpussy2 === true) {
      text(' ');
      audio('ouchpussy2', 'play');
      text(' ');
    }
    text(' ');
    if (s.metalstair === true) {
      text(' ');
      audio('metalstair', 'volume', 1.5, 'play');
      text(' ');
      delete s.metalstair;
      text(' ');
    }
    text(' ');
    if (s.explo1 === true || t.ranexplo1 === 1) {
      text(' ');
      audio('explo1', 'play');
      text(' ');
    }
    text(' ');
    if (s.explo2 === true || t.ranexplo2 === 1) {
      text(' ');
      audio('explo2', 'play');
      text(' ');
    }
    text(' ');
    if (s.explo3 === true || t.ranexplo3 === 1) {
      text(' ');
      audio('explo3', 'play');
      text(' ');
    }
    text(' ');
    if (s.spaceland === true) {
      text(' ');
      audio('spaceland', 'play');
      text(' ');
    }
    text(' ');
    if (s.manscream === true) {
      text(' ');
      audio('manscream', 'play');
      text(' ');
    }
    text(' ');
    if (s.scare === true) {
      text(' ');
      audio('scare', 'play');
      text(' ');
    }
    text(' ');
    if (s.swollowit === true) {
      text(' ');
      t.swran = random(1, 3);
      text(' ');
      if (t.swran === 1) {
        text(' ');
        audio('swollow1', 'play');
        text(' ');
      } else if (t.swran === 2) {
        text(' ');
        audio('swollow2', 'play');
        text(' ');
      } else if (t.swran === 3) {
        text(' ');
        audio('swollow3', 'play');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.a556fire === true) {
      text(' ');
      audio('556fire', 'play');
      text(' ');
    }
    text(' ');
    if (s.pistolfire === true) {
      text(' ');
      audio('pistolfire', 'play');
      text(' ');
    }
    text(' ');
    if (s.crawler === true) {
      text(' ');
      audio('crawler', 'play');
      text(' ');
    }
    text('  ');
    if (t.unsetnogo === true) {
      text(' ');
      audio('missiontake', 'volume', 0.8, 'play');
      text(' ');
    }
    text(' ');
    if (s.missiontake === true) {
      text(' ');
      audio('missiontake', 'volume', 0.8, 'play');
      text(' ');
    }
    text('  ');
    if (s.assigngirl === true) {
      text(' ');
      audio('sirgirl', 'volume', 0.5, 'play');
      text(' ');
      delete s.assigngirl;
      text(' ');
    }
    text(' ');
    if (s.assigngirl2 === true) {
      text(' ');
      audio('sirgirl2', 'play');
      text(' ');
      delete s.assigngirl2;
      text(' ');
    }
    text(' ');
    if (s.hire === true) {
      text(' ');
      audio('hire', 'play');
      text(' ');
      delete s.hire;
      text(' ');
    }
    text(' ');
    if (s.wroolgrowl === true) {
      text(' ');
      audio('wrool', 'play');
      text(' ');
    }
    text(' ');
    if (s.ship === true) {
      text(' ');
      audio('ship', 'play');
      text(' ');
    }
    text(' ');
    if (s.readyfollow === true) {
      text(' ');
      audio('readyfollow', 'play');
      text(' ');
      delete s.readyfollow;
      text(' ');
    }
    text('   ');
    if (s.sexeffect === true || s.sexeffect === undefined) {
      text(' ');
      if (s.ouch1 === true) {
        text(' ');
        audio('ouch1', 'play');
        text(' ');
        delete s.ouch1;
        text(' ');
      }
      text(' ');
      if (s.ouch2 === true) {
        text(' ');
        audio('ouch2', 'play');
        text(' ');
        delete s.ouch2;
        text(' ');
      }
      text(' ');
      if (s.nippled === true) {
        text(' ');
        audio('ouch6', 'play');
        text(' ');
        delete s.nippled;
        text(' ');
      }
      text(' ');
      if (s.clitted === true) {
        text(' ');
        audio('ouch8', 'play');
        text(' ');
        delete s.clitted;
        text(' ');
      }
      text(' ');
      if (s.spanking === true || s.justslapped === true) {
        text(' ');
        t.spankroll = random(1, 3);
        text(' ');
        t.whiproll2 = random(1, 12);
        text(' ');
        if (t.spankroll === 1) {
          audio('spank1', 'play');
        }
        text(' ');
        if (t.spankroll === 2) {
          audio('spank2', 'play');
        }
        text(' ');
        if (t.spankroll === 3) {
          audio('spank3', 'play');
        }
        text(' ');
        if (t.whiproll2 === 1) {
          audio('ouch1', 'play');
        }
        text(' ');
        if (t.whiproll2 === 2) {
          audio('ouch2', 'play');
        }
        text(' ');
        if (t.whiproll2 === 3) {
          audio('ouch3', 'play');
        }
        text(' ');
        if (t.whiproll2 === 4) {
          audio('ouch4', 'play');
        }
        text(' ');
        if (t.whiproll2 === 5) {
          audio('ouch5', 'play');
        }
        text(' ');
        if (t.whiproll2 === 6) {
          audio('ouch6', 'play');
        }
        text(' ');
        if (t.whiproll2 === 7) {
          audio('ouch7', 'play');
        }
        text(' ');
        if (t.whiproll2 === 8) {
          audio('ouch8', 'play');
        }
        text(' ');
        if (t.whiproll2 === 9) {
          audio('ouch9', 'play');
        }
        text(' ');
        if (t.whiproll2 === 10) {
          audio('ouch10', 'play');
        }
        text(' ');
        if (t.whiproll2 === 11) {
          audio('ouch11', 'play');
        }
        text(' ');
        if (t.whiproll2 === 12) {
          audio('ouchpussy2', 'play');
        }
        text(' ');
        delete s.justslapped;
        text(' ');
      }
      text(' ');
      if (s.whipping === true || t.whipping === true) {
        text(' ');
        t.whiproll = random(1, 8);
        text(' ');
        t.whiproll2 = random(1, 15);
        text(' ');
        t.whiproll3 = random(1, 2);
        text(' ');
        if (t.whiproll === 1) {
          audio('whip1', 'play');
        }
        text(' ');
        if (t.whiproll === 2) {
          audio('whip2', 'play');
        }
        text(' ');
        if (t.whiproll === 3) {
          audio('whip3', 'play');
        }
        text(' ');
        if (t.whiproll === 4) {
          audio('whip4', 'play');
        }
        text(' ');
        if (t.whiproll === 5) {
          audio('whip5', 'play');
        }
        text(' ');
        if (t.whiproll === 6) {
          audio('whip6', 'play');
        }
        text(' ');
        if (t.whiproll === 7) {
          audio('whip7', 'play');
        }
        text(' ');
        if (t.whiproll === 8) {
          audio('whip8', 'play');
        }
        text(' ');
        if (s.action12b !== true) {
          text(' ');
          if (t.whiproll2 === 1) {
            audio('ouch1', 'play');
          }
          text(' ');
          if (t.whiproll2 === 2) {
            audio('ouch2', 'play');
          }
          text(' ');
          if (t.whiproll2 === 3) {
            audio('ouch3', 'play');
          }
          text(' ');
          if (t.whiproll2 === 4) {
            audio('ouch4', 'play');
          }
          text(' ');
          if (t.whiproll2 === 5) {
            audio('ouch5', 'play');
          }
          text(' ');
          if (t.whiproll2 === 6) {
            audio('ouch6', 'play');
          }
          text(' ');
          if (t.whiproll2 === 7) {
            audio('ouch7', 'play');
          }
          text(' ');
          if (t.whiproll2 === 8) {
            audio('ouch8', 'play');
          }
          text(' ');
          if (t.whiproll2 === 9) {
            audio('ouch9', 'play');
          }
          text(' ');
          if (t.whiproll2 === 10) {
            audio('ouch10', 'play');
          }
          text(' ');
          if (t.whiproll2 === 11) {
            audio('ouch11', 'play');
          }
          text(' ');
          if (t.whiproll2 === 12) {
            audio('ouchpussy2', 'play');
          }
          text(' ');
          if (t.whiproll2 === 13) {
            audio('ouch12', 'play');
          }
          text(' ');
          if (t.whiproll2 === 14) {
            audio('ouch13', 'play');
          }
          text(' ');
          if (t.whiproll2 === 15) {
            audio('ouch14', 'play');
          }
          text(' ');
        } else {
          text(' ');
          if (t.whiproll3 === 1) {
            audio('ouchpussy1', 'play');
          }
          text(' ');
          if (t.whiproll3 === 2) {
            audio('ouchpussy2', 'play');
          }
          text(' ');
        }
        text(' ');
        delete s.whipping;
        text(' ');
      }
      text(' ');
      t.orgroll = random(1, 3);
      text(' ');
      if (s.callorgasm === true) {
        text(' ');
        if (t.orgroll === 1) {
          text(' ');
          audio('ouchgag1', 'play');
          text(' ');
        } else if (t.orgroll === 2) {
          text(' ');
          audio('femaleorg1', 'play');
          text(' ');
        } else if (t.orgroll === 3) {
          text(' ');
          audio('femaleorg2', 'play');
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.femaleorg1 === true) {
        text(' ');
        audio('femaleorg1', 'play');
        text(' ');
      }
      text(' ');
    }
    text('     ');
  }
  text(' ');
  if (s.startshowering === true) {
    text(' ');
    delete s.startshowering;
    text(' ');
  }
  text(' ');
  if (s.exitshower === true) {
    text(' ');
    delete s.exitshower;
    text(' ');
  }
  text(' ');
  if (s.comesfromload === true) {
    text(' ');
    delete s.comesfromload;
    text(' ');
  }
  text(' ');
  delete s.city;
  text(' ');
  delete s.metalstair;
  text(' ');
  delete s.explo1;
  text(' ');
  delete s.explo2;
  text(' ');
  delete s.explo3;
  text(' ');
  delete s.undress;
  text(' ');
  delete s.alarmsound;
  text(' ');
  delete s.monstergrowl;
  text(' ');
  s.removebutt = false;
  text(' ');
  delete s.missiontake;
  text(' ');
  delete s.thump;
  text(' ');
  delete s.a556fire;
  text(' ');
  delete s.pistolfire;
  text(' ');
  delete s.clearthroat;
  text(' ');
  delete s.rel8;
  text(' ');
  delete s.rel2;
  text(' ');
  delete s.rel4;
  text(' ');
  delete s.rel5;
  text(' ');
  delete s.build;
  text(' ');
  delete s.demolish;
  text(' ');
  delete s.seagulls;
  text(' ');
  delete s.msap;
  text(' ');
  delete s.ship;
  text(' ');
  delete s.spaceland;
  text(' ');
  delete s.crawler;
  text(' ');
  delete s.zeph;
  text(' ');
  delete s.trance;
  text(' ');
  delete s.fullfight;
  text(' ');
  delete s.manscream;
  text(' ');
  delete s.jump;
  text(' ');
  delete s.mindmelt;
  text(' ');
  delete s.spacehorror;
  text(' ');
  delete s.voidbeast;
  text(' ');
  delete s.voidbeast2;
  text(' ');
  delete s.tear;
  text(' ');
  delete s.prison;
  text(' ');
  delete s.scare;
  text(' ');
  delete s.radiation;
  text(' ');
  delete s.firerange;
  text(' ');
  delete s.wroolgrowl;
  text(' ');
  delete s.ouch6;
  text(' ');
  delete s.ouch5;
  text(' ');
  delete s.rifleshot;
  text(' ');
  delete s.crossbowshot;
  text(' ');
  delete s.lostcombat;
  text(' ');
  delete s.knock;
  text(' ');
  delete s.hammerhit;
  text(' ');
  delete s.swollowit;
  text(' ');
  delete s.lock;
  text(' ');
  delete s.elevator;
  text(' ');
  delete s.take;
  text(' ');
  delete s.swordhit2;
  text(' ');
  delete s.ouchpussy2;
  text(' ');
  delete s.noxipede;
  text(' ');
  delete s.callorgasm;
  text(' ');
  delete s.femaleorg1;
  text(' ');
  delete s.voidfiend;
  text(' ');
  delete s.monstergrowl2;
  text(' ');
  delete s.boat;
  text(' ');
  delete s.equip;
  text(' ');
  delete s.cut;
}
