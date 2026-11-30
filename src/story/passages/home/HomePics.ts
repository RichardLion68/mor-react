// Migrated from Twine passage "HomePics" (tags: nobr).
import { html, image, s, setup, t, text } from '../../api';

export const meta = { name: 'HomePics', tags: ['nobr'] };

export default function p_HomePics() {
  t.testb = s.bedgirls;
  if (s.nsfw === undefined && s.bedgirls >= 0 && (s.comesfromdream === true || s.comesfromservice === true)) {
    text(' ');
    if (s.bedgirls >= 0 && s.bedgirls <= 4) {
      text('  ');
      if (s.bedgirls === 1 && s.bedgirlav === 4) {
        text(' ');
        image(s.imgpath + 'Av' + s.bedgirlav + '/inbed.jpg');
        text(' ');
      } else {
        text(' ');
        image(s.imgpath + 'Interiors/wakeup' + s.bedgirls + '.jpg');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.bedgirls >= 5) {
      text(' ');
      image(s.imgpath + 'Interiors/wakeup5.jpg');
      text(' ');
    }
    text(' ');
  } else {
    text(' ');
    s.liveroom = s.mch.liveroom.level;
    text(' ');
    s.liveroom += 1;
    text(' ');
    if (
      s.girlid === 1 ||
      s.girlid === 2 ||
      s.girlid === 3 ||
      s.girlid === 5 ||
      s.girlid === 14 ||
      s.girlid === 10 ||
      s.girlid === 15 ||
      s.girlid === 16
    ) {
      text(' ');
      t.okgirl = true;
      text(' ');
      if (s.state === 0) {
        text(' ');
        t.path = 'C:/Telsior/Pics/Av' + s.girlid;
        text(' ');
      }
      text(' ');
      if (s.state === 1) {
        text(' ');
        t.path = 'Pics/Av' + s.girlid;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.npc !== undefined && t.npc.raanaFirstTitan === true && t.npc.girlid === s.girlid && s.liveroom <= 1) {
      text(' ');
      t.okgirl = true;
      t.path = 'Mods/HouseWars/AvA';
      text(' ');
    } else if (
      t.npc !== undefined &&
      t.npc.raanaFirstTitan === true &&
      t.npc.girlid === s.girlid &&
      (s.liveroom === 2 || s.liveroom === 3)
    ) {
      text(' ');
      t.okgirl = true;
      t.path = 'Mods/HouseWars/AvA';
      text(' ');
    }
    text(' ');
    if (s.bondage >= 1 || s.avatarunc === true || s.busy >= 1 || s.nsfw === 1) {
      t.okgirl = false;
    }
    text(' ');
    if (s.weatherroll <= 2) {
      text(' ');
      image(s.imgpath + 'Interiors/housec.jpg');
      text(' ');
    } else {
      text(' ');
      if (s.daycount >= 60 && s.daycount <= 190) {
        text('  ');
        if (s.liveroom <= 1) {
          if (t.okgirl === true) {
            image(setup.raanaInheritedGraphicV16171(t.path + '/home1.jpg', t.npc, false));
          } else {
            image(s.imgpath + 'Interiors/house1d.jpg');
          }
        }
        text(' ');
        if (s.liveroom === 2) {
          if (t.okgirl === true) {
            if (t.path === 'Mods/HouseWars/AvA') {
              html(
                '<img src="setup.raanaLaraScenePicV16119(&quot;home2.jpg&quot;, &quot;Interiors/house2d.jpg&quot;)">',
              );
            } else {
              image(setup.raanaInheritedGraphicV16171(t.path + '/home2.jpg', t.npc, false));
            }
          } else {
            image(s.imgpath + 'Interiors/house2d.jpg');
          }
        }
        text(' ');
        if (s.liveroom === 3) {
          if (t.okgirl === true) {
            if (t.path === 'Mods/HouseWars/AvA') {
              html(
                '<img src="setup.raanaLaraScenePicV16119(&quot;home2.jpg&quot;, &quot;Interiors/house3d.jpg&quot;)">',
              );
            } else {
              image(setup.raanaInheritedGraphicV16171(t.path + '/home2.jpg', t.npc, false));
            }
          } else {
            image(s.imgpath + 'Interiors/house3d.jpg');
          }
        }
        text(' ');
        if (s.liveroom === 4) {
          image(s.imgpath + 'Interiors/house4d.jpg');
        }
        text(' ');
      } else {
        text('  ');
        if (s.liveroom <= 1) {
          image(s.imgpath + 'Interiors/house1n.jpg');
        }
        text(' ');
        if (s.liveroom === 2) {
          image(s.imgpath + 'Interiors/house2n.jpg');
        }
        text(' ');
        if (s.liveroom === 3) {
          image(s.imgpath + 'Interiors/house3n.jpg');
        }
        text(' ');
        if (s.liveroom === 4) {
          image(s.imgpath + 'Interiors/house4n.jpg');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  delete s.bedgirlav;
  delete s.mbjav;
  delete s.bedgirls;
}
