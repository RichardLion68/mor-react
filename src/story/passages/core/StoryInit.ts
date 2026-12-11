// Migrated from Twine passage "StoryInit".
import { cacheAudio, createPlaylist, html, newMeter, s } from '../../api';

export const meta = { name: 'StoryInit', tags: [] };

export default function p_StoryInit() {
  document.title = 'Fantasy Football'; // browser tab name (also set in index.html)
  html('<br><br><br><br><br>');
  cacheAudio('audio0', 'Sounds/outside/audio0.mp3');
  html('<br>');
  cacheAudio('audio1', 'Sounds/outside/audio1.mp3');
  html('<br>');
  cacheAudio('audio1b', 'Sounds/outside/audio1b.mp3');
  html('<br>');
  cacheAudio('audio3', 'Sounds/outside/audio3.mp3');
  html('<br>');
  cacheAudio('audio4', 'Sounds/outside/audio4.mp3');
  html('<br>');
  cacheAudio('audio5', 'Sounds/outside/audio5.mp3');
  html('<br>');
  cacheAudio('audio6', 'Sounds/outside/audio6.mp3');
  html('<br>');
  cacheAudio('audio7', 'Sounds/outside/audio7.mp3');
  html('<br>');
  cacheAudio('audio8', 'Sounds/outside/audio8.mp3');
  html('<br>');
  cacheAudio('audio9', 'Sounds/outside/audio9.mp3');
  html('<br>');
  cacheAudio('audio10', 'Sounds/outside/audio10.mp3');
  html('<br>');
  cacheAudio('audio11', 'Sounds/outside/audio11.mp3');
  html('<br>');
  cacheAudio('audio12', 'Sounds/outside/audio12.mp3');
  html('<br>');
  cacheAudio('ms', 'Sounds/outside/ms.mp3');
  html('<br>');
  cacheAudio('msap', 'Sounds/outside/msap.mp3');
  html('<br>');
  cacheAudio('ship', 'Sounds/outside/ship.mp3');
  html('<br>');
  cacheAudio('combat3', 'Sounds/outside/combat3.mp3');
  html('<br>');
  cacheAudio('combat4', 'Sounds/outside/combat4.mp3');
  html('<br>');
  cacheAudio('greatcity', 'Sounds/outside/greatcity.mp3');
  html('<br><br><br>');
  cacheAudio('storm', 'Sounds/outside/storm.mp3');
  html('<br>');
  cacheAudio('stormin', 'Sounds/inside/stormin.mp3');
  html('<br>');
  cacheAudio('market', 'Sounds/outside/market.mp3');
  html('<br>');
  cacheAudio('theatre', 'Sounds/inside/theatre.mp3');
  html('<br>');
  cacheAudio('kymanto', 'Sounds/inside/kymanto.mp3');
  html('<br>');
  cacheAudio('crowd', 'Sounds/inside/crowd.mp3');
  html('<br>');
  cacheAudio('forest', 'Sounds/outside/forest.mp3');
  html('<br>');
  cacheAudio('mystery', 'Sounds/effects/mystery.mp3');
  html('<br>');
  cacheAudio('city', 'Sounds/outside/city.mp3');
  html('<br>');
  cacheAudio('combat2', 'Sounds/outside/combat2.mp3');
  html('<br>');
  cacheAudio('rel4', 'Sounds/effects/rel4.mp3');
  html('<br>');
  cacheAudio('rel5', 'Sounds/effects/rel5.mp3');
  html('<br>');
  cacheAudio('rel8', 'Sounds/effects/rel8.mp3');
  html('<br>');
  cacheAudio('build', 'Sounds/effects/build.mp3');
  html('<br>');
  cacheAudio('demolish', 'Sounds/effects/demolish.mp3');
  html('<br>');
  cacheAudio('crawler', 'Sounds/effects/crawler.mp3');
  html('<br>');
  cacheAudio('zeph', 'Sounds/effects/zeph.mp3');
  html('<br>');
  cacheAudio('fullfight', 'Sounds/effects/fullfight.mp3');
  html('<br>');
  cacheAudio('minigun', 'Sounds/effects/minigun.mp3');
  html('<br>');
  cacheAudio('spacehorror', 'Sounds/quest/spacehorror.mp3');
  html('<br>');
  cacheAudio('wasp', 'Sounds/effects/wasp.mp3');
  html('<br>');
  cacheAudio('voidbeast', 'Sounds/effects/voidbeast.mp3');
  html('<br>');
  cacheAudio('voidbeast2', 'Sounds/effects/voidbeast2.mp3');
  html('<br>');
  cacheAudio('tear', 'Sounds/effects/tear.mp3');
  html('<br>');
  cacheAudio('prison', 'Sounds/effects/prison.mp3');
  html('<br>');
  cacheAudio('neme', 'Sounds/effects/neme.mp3');
  html('<br>');
  cacheAudio('gaxe', 'Sounds/effects/gaxe.mp3');
  html('<br>');
  cacheAudio('scare', 'Sounds/effects/scare.mp3');
  html('<br>');
  cacheAudio('radiation', 'Sounds/effects/radiation.mp3');
  html('<br>');
  cacheAudio('horror3', 'Sounds/quest/horror3.mp3');
  html('<br>');
  cacheAudio('dengidie', 'Sounds/effects/dengidie.mp3');
  html('<br>');
  cacheAudio('heavysword', 'Sounds/effects/heavysword.mp3');
  html('<br>');
  cacheAudio('wrool', 'Sounds/effects/wrool.mp3');
  html('<br>');
  cacheAudio('r55', 'Sounds/effects/r55.mp3');
  html('<br>');
  cacheAudio('556fire2', 'Sounds/effects/556fire2.mp3');
  html('<br>');
  cacheAudio('556fire3', 'Sounds/effects/556fire3.mp3');
  html('<br>');
  cacheAudio('plasma', 'Sounds/effects/plasma.mp3');
  html('<br>');
  cacheAudio('plasma2', 'Sounds/effects/plasma2.mp3');
  html('<br>');
  cacheAudio('plasma3', 'Sounds/effects/plasma3.mp3');
  html('<br>');
  cacheAudio('plasma4', 'Sounds/effects/plasma4.mp3');
  html('<br>');
  cacheAudio('plasma5', 'Sounds/effects/plasma5.mp3');
  html('<br>');
  cacheAudio('elevator', 'Sounds/effects/elevator.mp3');
  html('<br>');
  cacheAudio('waki1', 'Sounds/effects/waki1.wav');
  html('<br>');
  cacheAudio('waki2', 'Sounds/effects/waki2.wav');
  html('<br>');
  cacheAudio('machinedie1', 'Sounds/effects/machinedie1.mp3');
  html('<br>');
  cacheAudio('nspit', 'Sounds/effects/nspit.mp3');
  html('<br><br><br>');
  cacheAudio('furry', 'Sounds/inside/furry.mp3');
  html('<br>');
  cacheAudio('tavern', 'Sounds/inside/tavern.mp3');
  html('<br><br>');
  cacheAudio('industry', 'Sounds/inside/industry.mp3');
  html('<br>');
  cacheAudio('humming', 'Sounds/inside/humming.mp3');
  html('<br><br>');
  cacheAudio('combat1', 'Sounds/outside/combat1.mp3');
  html('<br>');
  cacheAudio('combat5', 'Sounds/outside/combat5.mp3');
  html('<br><br><br>');
  cacheAudio('door1', 'Sounds/vendor/door1.mp3');
  html('<br>');
  cacheAudio('buy', 'Sounds/vendor/buy.mp3');
  html('<br>');
  cacheAudio('shower', 'Sounds/home/shower.mp3');
  html('<br>');
  cacheAudio('showerout', 'Sounds/home/showerout.mp3');
  html('<br><br>');
  cacheAudio('horror1', 'Sounds/quest/horror1.mp3');
  html('<br>');
  cacheAudio('cave2', 'Sounds/quest/cave2.mp3');
  html('<br>');
  cacheAudio('horror2', 'Sounds/quest/horror2.mp3');
  html('<br><br><br>');
  cacheAudio('sirgirl', 'Sounds/home/sirgirl.mp3');
  html('<br>');
  cacheAudio('sirgirl2', 'Sounds/home/sirgirl2.mp3');
  html('<br>');
  cacheAudio('hire', 'Sounds/effects/hire.wav');
  html('<br>');
  cacheAudio('alarmsound', 'Sounds/effects/alarmsound.mp3');
  html('<br>');
  cacheAudio('epicbutt', 'Sounds/effects/epicbutt.mp3');
  html('<br>');
  cacheAudio('epicbutt2', 'Sounds/effects/epicbutt2.mp3');
  html('<br>');
  cacheAudio('click', 'Sounds/effects/click.wav');
  html('<br>');
  cacheAudio('complete', 'Sounds/effects/complete.mp3');
  html('<br>');
  cacheAudio('missiontake', 'Sounds/effects/missiontake.mp3');
  html('<br>');
  cacheAudio('write', 'Sounds/effects/write.mp3');
  html('<br>');
  cacheAudio('denied', 'Sounds/effects/denied.mp3');
  html('<br>');
  cacheAudio('readyfollow', 'Sounds/effects/readyfollow.wav');
  html('<br>');
  cacheAudio('openbook', 'Sounds/effects/openbook.wav');
  html('<br>');
  cacheAudio('closebook', 'Sounds/effects/closebook.mp3');
  html('<br>');
  cacheAudio('applaud', 'Sounds/effects/applaud.mp3');
  html('<br>');
  cacheAudio('thump', 'Sounds/effects/thump.mp3');
  html('<br>');
  cacheAudio('ghouldie', 'Sounds/effects/ghouldie.mp3');
  html('<br>');
  cacheAudio('eat', 'Sounds/effects/eat.mp3');
  html('<br>');
  cacheAudio('manhole', 'Sounds/effects/manhole.mp3');
  html('<br>');
  cacheAudio('knock', 'Sounds/effects/knock.mp3');
  html('<br>');
  cacheAudio('hatch', 'Sounds/effects/hatch.mp3');
  html('<br>');
  cacheAudio('booktrain', 'Sounds/effects/booktrain.mp3');
  html('<br>');
  cacheAudio('firerange', 'Sounds/effects/firerange.mp3');
  html('<br>');
  cacheAudio('wrooldie', 'Sounds/effects/wrooldie.mp3');
  html('<br>');
  cacheAudio('softstair', 'Sounds/effects/softstair.mp3');
  html('<br>');
  cacheAudio('crash', 'Sounds/effects/crash.mp3');
  html('<br>');
  cacheAudio('paddle', 'Sounds/effects/paddle.mp3');
  html('<br>');
  cacheAudio('crows', 'Sounds/effects/crows.mp3');
  html('<br>');
  cacheAudio('plop', 'Sounds/effects/plop.mp3');
  html('<br>');
  cacheAudio('explo1', 'Sounds/effects/explo1.mp3');
  html('<br>');
  cacheAudio('explo2', 'Sounds/effects/explo2.mp3');
  html('<br>');
  cacheAudio('explo3', 'Sounds/effects/explo3.mp3');
  html('<br>');
  cacheAudio('clearthroat', 'Sounds/effects/clearthroat.mp3');
  html('<br>');
  cacheAudio('cybercannon', 'Sounds/effects/cybercannon.mp3');
  html('<br>');
  cacheAudio('spaceland', 'Sounds/effects/spaceland.mp3');
  html('<br>');
  cacheAudio('psi', 'Sounds/effects/psi.mp3');
  html('<br>');
  cacheAudio('manscream', 'Sounds/effects/manscream.mp3');
  html('<br>');
  cacheAudio('cydikar', 'Sounds/effects/cydikar.mp3');
  html('<br>');
  cacheAudio('jump', 'Sounds/effects/jump.mp3');
  html('<br>');
  cacheAudio('mindmelt', 'Sounds/effects/mindmelt.mp3');
  html('<br>');
  cacheAudio('enemydie3', 'Sounds/effects/enemydie3.mp3');
  html('<br>');
  cacheAudio('enemydie4', 'Sounds/effects/enemydie4.mp3');
  html('<br>');
  cacheAudio('girl3die', 'Sounds/effects/girl3die.mp3');
  html('<br>');
  cacheAudio('girl4die', 'Sounds/effects/girl4die.mp3');
  html('<br>');
  cacheAudio('hammerhit', 'Sounds/effects/hammerhit.mp3');
  html('<br>');
  cacheAudio('swollow1', 'Sounds/effects/swollow1.mp3');
  html('<br>');
  cacheAudio('swollow2', 'Sounds/effects/swollow2.mp3');
  html('<br>');
  cacheAudio('swollow3', 'Sounds/effects/swollow3.mp3');
  html('<br>');
  cacheAudio('noxipede', 'Sounds/effects/noxipede.mp3');
  html('<br>');
  cacheAudio('noxipededeath', 'Sounds/effects/noxipededeath.mp3');
  html('<br>');
  cacheAudio('siren', 'Sounds/effects/siren.mp3');
  html('<br>');
  cacheAudio('voidfiend', 'Sounds/effects/voidfiend.mp3');
  html('<br>');
  cacheAudio('monstergrowl2', 'Sounds/effects/monstergrowl2.mp3');
  html('<br>');
  cacheAudio('boat', 'Sounds/effects/boat.mp3');
  html('<br><br><br>');
  cacheAudio('goodhack', 'Sounds/effects/goodhack.mp3');
  html('<br>');
  cacheAudio('failhack', 'Sounds/effects/failhack.mp3');
  html('<br><br><br>');
  cacheAudio('dooropen1', 'Sounds/effects/dooropen1.mp3');
  html('<br>');
  cacheAudio('dooropen2', 'Sounds/effects/dooropen2.mp3');
  html('<br>');
  cacheAudio('metalstair', 'Sounds/effects/metalstair.mp3');
  html('<br>');
  cacheAudio('arenacrowd', 'Sounds/effects/arenacrowd.mp3');
  html('<br>');
  cacheAudio('trance', 'Sounds/effects/trance.mp3');
  html('<br>');
  cacheAudio('temple', 'Sounds/inside/temple.mp3');
  html('<br>');
  cacheAudio('undress', 'Sounds/effects/undress.mp3');
  html('<br>');
  cacheAudio('seagulls', 'Sounds/effects/seagulls.mp3');
  html('<br><br><br>');
  cacheAudio('autofire', 'Sounds/effects/556fire2.mp3');
  html('<br>');
  cacheAudio('556fire', 'Sounds/effects/556fire.mp3');
  html('<br>');
  cacheAudio('pistolfire', 'Sounds/effects/pistolfire.mp3');
  html('<br>');
  cacheAudio('pistolfiremiss', 'Sounds/effects/pistolfiremiss.mp3');
  html('<br>');
  cacheAudio('riflefire', 'Sounds/effects/riflefire.mp3');
  html('<br>');
  cacheAudio('riflefire2', 'Sounds/effects/riflefire2.mp3');
  html('<br>');
  cacheAudio('riflefire3', 'Sounds/effects/riflefire3.mp3');
  html('<br><br>');
  cacheAudio('priflefire', 'Sounds/effects/priflefire.mp3');
  html('<br>');
  cacheAudio('rifle50fire', 'Sounds/effects/rifle50fire.mp3');
  html('<br>');
  cacheAudio('riflefiremiss', 'Sounds/effects/riflefiremiss.mp3');
  html('<br>');
  cacheAudio('shotgunfire', 'Sounds/effects/shotgunfire.mp3');
  html('<br>');
  cacheAudio('crossbowfire', 'Sounds/effects/crossbowfire.wav');
  html('<br>');
  cacheAudio('revolverfire', 'Sounds/effects/revolverfire.mp3');
  html('<br>');
  cacheAudio('coil', 'Sounds/effects/coil.mp3');
  html('<br>');
  cacheAudio('coil2', 'Sounds/effects/coil2.mp3');
  html('<br>');
  cacheAudio('coil3', 'Sounds/effects/coil3.mp3');
  html('<br><br>');
  cacheAudio('machine40', 'Sounds/effects/machine40.mp3');
  html('<br>');
  cacheAudio('machine402', 'Sounds/effects/machine402.mp3');
  html('<br>');
  cacheAudio('tank100', 'Sounds/effects/tank100.mp3');
  html('<br><br><br>');
  cacheAudio('swordhit', 'Sounds/effects/swordhit.mp3');
  html('<br>');
  cacheAudio('swordhit2', 'Sounds/effects/swordhit2.mp3');
  html('<br>');
  cacheAudio('swordhit3', 'Sounds/effects/swordhit3.wav');
  html('<br>');
  cacheAudio('sledgehit', 'Sounds/effects/sledgehit.mp3');
  html('<br>');
  cacheAudio('knifehit', 'Sounds/effects/knifehit.mp3');
  html('<br>');
  cacheAudio('staffhit', 'Sounds/effects/staffhit.mp3');
  html('<br>');
  cacheAudio('whiphit', 'Sounds/effects/whiphit.mp3');
  html('<br>');
  cacheAudio('gl', 'Sounds/effects/gl.mp3');
  html('<br><br>');
  cacheAudio('punch1', 'Sounds/effects/punch1.mp3');
  html('<br>');
  cacheAudio('punch2', 'Sounds/effects/punch2.wav');
  html('<br><br><br>');
  cacheAudio('girl1die', 'Sounds/effects/girl1die.wav');
  html('<br>');
  cacheAudio('girl2die', 'Sounds/effects/girl2die.mp3');
  html('<br>');
  cacheAudio('playerdie', 'Sounds/effects/playerdie.wav');
  html('<br>');
  cacheAudio('mercdie', 'Sounds/effects/mercdie.wav');
  html('<br>');
  cacheAudio('enemydie', 'Sounds/effects/enemydie.mp3');
  html('<br>');
  cacheAudio('enemydie2', 'Sounds/effects/enemydie2.mp3');
  html('<br>');
  cacheAudio('monster', 'Sounds/effects/monster.mp3');
  html('<br>');
  cacheAudio('monsters', 'Sounds/effects/monsters.mp3');
  html('<br>');
  cacheAudio('monstergrowl', 'Sounds/effects/monstergrowl.mp3');
  html('<br><br>');
  cacheAudio('stop', 'Sounds/effects/stop.mp3');
  html('<br>');
  cacheAudio('claw', 'Sounds/effects/claw.mp3');
  html('<br>');
  cacheAudio('monsterdie', 'Sounds/effects/monsterdie.mp3');
  html('<br>');
  cacheAudio('smith', 'Sounds/effects/smith.mp3');
  html('<br>');
  cacheAudio('stairs', 'Sounds/effects/stairs.mp3');
  html('<br><br><br>');
  cacheAudio('lostcombat', 'Sounds/effects/lostcombat.mp3');
  html('<br>');
  cacheAudio('woncombat', 'Sounds/effects/woncombat.mp3');
  html('<br><br><br>');
  cacheAudio('money', 'Sounds/effects/money.wav');
  html('<br>');
  cacheAudio('equip', 'Sounds/effects/equip.mp3');
  html('<br>');
  cacheAudio('equip2', 'Sounds/effects/equip.mp3');
  html('<br>');
  cacheAudio('equip3', 'Sounds/effects/equip.mp3');
  html('<br>');
  cacheAudio('lock', 'Sounds/effects/lock.mp3');
  html('<br>');
  cacheAudio('gunready', 'Sounds/effects/gunready.mp3');
  html('<br>');
  cacheAudio('coffeesip', 'Sounds/effects/coffeesip.mp3');
  html('<br>');
  cacheAudio('keypadbutt', 'Sounds/effects/keypadbutt.mp3');
  html('<br><br>');
  cacheAudio('foodmake', 'Sounds/effects/foodmake.mp3');
  html('<br>');
  cacheAudio('cloth', 'Sounds/effects/cloth.mp3');
  html('<br><br><br><br><br>');
  cacheAudio('gateopen', 'Sounds/effects/gateopen.mp3');
  html('<br>');
  cacheAudio('stimmed', 'Sounds/effects/stimmed.mp3');
  html('<br>');
  cacheAudio('opencomp', 'Sounds/effects/opencomp.mp3');
  html('<br>');
  cacheAudio('bath', 'Sounds/effects/bath.mp3');
  html('<br><br><br>');
  cacheAudio('spank1', 'Sounds/sexeffects/spank1.mp3');
  html('<br>');
  cacheAudio('spank2', 'Sounds/sexeffects/spank2.mp3');
  html('<br>');
  cacheAudio('spank3', 'Sounds/sexeffects/spank3.mp3');
  html('<br><br><br>');
  cacheAudio('whip1', 'Sounds/sexeffects/whip1.mp3');
  html('<br>');
  cacheAudio('whip2', 'Sounds/sexeffects/whip2.mp3');
  html('<br>');
  cacheAudio('whip3', 'Sounds/sexeffects/whip3.mp3');
  html('<br>');
  cacheAudio('whip4', 'Sounds/sexeffects/whip4.mp3');
  html('<br>');
  cacheAudio('whip5', 'Sounds/sexeffects/whip5.mp3');
  html('<br>');
  cacheAudio('whip6', 'Sounds/sexeffects/whip6.mp3');
  html('<br>');
  cacheAudio('whip7', 'Sounds/sexeffects/whip7.mp3');
  html('<br>');
  cacheAudio('whip8', 'Sounds/sexeffects/whip8.mp3');
  html('<br><br>');
  cacheAudio('ouch1', 'Sounds/sexeffects/ouch1.mp3');
  html('<br>');
  cacheAudio('ouch2', 'Sounds/sexeffects/ouch2.mp3');
  html('<br>');
  cacheAudio('ouch3', 'Sounds/sexeffects/ouch3.mp3');
  html('<br>');
  cacheAudio('ouch4', 'Sounds/sexeffects/ouch4.mp3');
  html('<br>');
  cacheAudio('ouch5', 'Sounds/sexeffects/ouch5.mp3');
  html('<br>');
  cacheAudio('ouch6', 'Sounds/sexeffects/ouch6.mp3');
  html('<br>');
  cacheAudio('ouch7', 'Sounds/sexeffects/ouch7.mp3');
  html('<br>');
  cacheAudio('ouch8', 'Sounds/sexeffects/ouch8.mp3');
  html('<br>');
  cacheAudio('ouch9', 'Sounds/sexeffects/ouch9.mp3');
  html('<br>');
  cacheAudio('ouch10', 'Sounds/sexeffects/ouch10.mp3');
  html('<br>');
  cacheAudio('ouch11', 'Sounds/sexeffects/ouch11.mp3');
  html('<br>');
  cacheAudio('ouch12', 'Sounds/sexeffects/ouch12.mp3');
  html('<br>');
  cacheAudio('ouch13', 'Sounds/sexeffects/ouch13.mp3');
  html('<br>');
  cacheAudio('ouch14', 'Sounds/sexeffects/ouch14.mp3');
  html('<br><br>');
  cacheAudio('ouchgag1', 'Sounds/sexeffects/ouchgag1.mp3');
  html('<br>');
  cacheAudio('ouchpussy1', 'Sounds/sexeffects/ouchpussy1.mp3');
  html('<br>');
  cacheAudio('ouchpussy2', 'Sounds/sexeffects/ouchpussy2.mp3');
  html('<br><br>');
  cacheAudio('femaleorg1', 'Sounds/sexeffects/femaleorg1.mp3');
  html('<br>');
  cacheAudio('femaleorg2', 'Sounds/sexeffects/femaleorg2.mp3');
  html('<br><br><br>');
  createPlaylist(
    'playlist1',
    'audio6',
    'audio10',
    'audio12',
    'audio5',
    'audio1b',
    'audio1',
    'audio7',
    'audio3',
    'audio4',
    'audio8',
  );
  html('<br><br><br><br><br><br><br><br>');
  newMeter('healthBar', {
    animation: ['300ms'],
    colors: ['red', 'yellow', 'black'],
    label: ['$masterhealth / $mastermaxhealth', '$mastermaxhealth', 'black', 'center'],
  });
  html('<br><br><br>');
  newMeter('mbar', { animation: ['300ms'], sizing: ['width:', '5px'], colors: ['#8B0000', 'yellow', 'black'] });
  html('<br><br>');
  newMeter('cs1bar', {
    animation: ['300ms'],
    sizing: ['width:', '5px', 'length:', '5px'],
    colors: ['#8B0000', 'yellow', 'black'],
  });
  html('<br><br>');
  newMeter('cs2bar', {
    animation: ['300ms'],
    sizing: ['width:', '5px', 'length:', '5px'],
    colors: ['#8B0000', 'yellow', 'black'],
  });
  html('<br><br>');
  newMeter('cs3bar', {
    animation: ['300ms'],
    sizing: ['width:', '5px', 'length:', '5px'],
    colors: ['#8B0000', 'yellow', 'black'],
  });
  html('<br><br>');
  newMeter('cs4bar', {
    animation: ['300ms'],
    sizing: ['width:', '5px', 'length:', '5px'],
    colors: ['#8B0000', 'yellow', 'black'],
  });
  html('<br><br><br>');
  newMeter('enemy1bar', {
    animation: ['300ms'],
    sizing: ['width:', '5px', 'length:', '5px'],
    colors: ['#8B0000', 'yellow', 'black'],
  });
  html('<br><br>');
  newMeter('enemy2bar', {
    animation: ['300ms'],
    sizing: ['width:', '5px', 'length:', '5px'],
    colors: ['#8B0000', 'yellow', 'black'],
  });
  html('<br><br>');
  newMeter('enemy3bar', {
    animation: ['300ms'],
    sizing: ['width:', '5px', 'length:', '5px'],
    colors: ['#8B0000', 'yellow', 'black'],
  });
  html('<br><br>');
  newMeter('enemy4bar', {
    animation: ['300ms'],
    sizing: ['width:', '5px', 'length:', '5px'],
    colors: ['#8B0000', 'yellow', 'black'],
  });
  html('<br><br>');
  newMeter('enemy5bar', {
    animation: ['300ms'],
    sizing: ['width:', '5px', 'length:', '5px'],
    colors: ['#8B0000', 'yellow', 'black'],
  });
  html('<br><br><br><br><br>');
  s.raanaExpandedModulesV1677 = {
    manhunter: false,
    garrison: false,
    children: false,
    katana: false,
    urban: false,
    ambush: false,
    wars: false,
    mines: false,
  };
  html('<br><br>');
  s.raanaModulesV16146 = {
    inherited_appearance: false,
    genealogy: false,
    nursery: false,
    heir: false,
    house_rules: false,
    npc_generation: false,
    scavenger: false,
    npc_pregnancy: false,
    child_development: false,
    dynasty: false,
    sendoff: false,
    classroom: false,
    npc_titles: false,
    custom_trading: false,
    captive_dispatch: false,
    street_criminal: false,
    zapin: false,
    wealth_raids: false,
    house_donations: false,
    house_politics: false,
    faction_income: false,
    declare_master: false,
    standing_caps: false,
    faction_loyalty: false,
    npc_combat: false,
    social_events: false,
    unique_indicator: false,
    quick_save: false,
    npc_reports: false,
  };
  html('<br>');
}
