// Migrated from Twine passage "GenBuy".
import {
  el,
  fadeIn,
  goto,
  html,
  image,
  link,
  numberbox,
  passage,
  print,
  random,
  s,
  setup,
  show,
  t,
  text,
  timed,
} from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'GenBuy', tags: [] };

export default function p_GenBuy() {
  el('style', {}, () => {
    html('<br><br>.pic {<br>    overflow-y: auto;<br>    overflow-x: hidden;<br>}<br>');
  });
  html('<br><br>');
  s.passa = passage();
  if (s.duracap < 0) {
    s.duracap = 0;
  }
  if (s.woodcap < 0) {
    s.woodcap = 0;
  }
  if (s.steelcap < 0) {
    s.steelcap = 0;
  }
  if (s.connectcap < 0) {
    s.connectcap = 0;
  }
  if (s.stimcontrol === undefined) {
    s.stimcontrol = [250, 0, 0];
  }
  if (s.pcorescap < 0) {
    s.pcorescap = 0;
  }
  if (s.hamcap === undefined) {
    s.hamcap = [20, 10];
  }
  el('div', { class: 'vendorpic' }, () => {
    t.nostuff = true;
    if (s.event === 1) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">FOOD RATION</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/food.png');
      text(' ');
    }
    text(' ');
    if (s.event === 2) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">PELTS</div></strong></center>' + '<br>',
      );
      image(s.imgpath + 'Stuff/pelts.png');
      text(' ');
    }
    text(' ');
    if (s.event === 3) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GUN POWDER</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/gpow.png');
      text(' ');
    }
    text(' ');
    if (s.event === 4) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">STEEL</div></strong></center>' + '<br>',
      );
      image(s.imgpath + 'Stuff/steelbig.png');
      text(' ');
    }
    text(' ');
    if (s.event === 5) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">FASTENERS</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/connect.png');
      text(' ');
    }
    text(' ');
    if (s.event === 6) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">WOOD</div></strong></center>' + '<br>',
      );
      image(s.imgpath + 'Stuff/wood.png');
      text(' ');
    }
    text(' ');
    if (s.event === 7) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DURASTEEL</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/dura.png');
      text(' ');
    }
    text(' ');
    if (s.event === 8) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">POWER CORES</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/powercore.png');
      text(' ');
    }
    text(' ');
    if (s.event === 9) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">TENDSTIM COMBAT INJECTOR</div>' +
          '</strong></center><br><br>',
      );
      image(s.imgpath + 'Stuff/tendstima.png');
      text(' ');
    }
    text(' ');
    if (s.event === 10) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">TENDSTIM</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/tendstimb.png');
      text(' ');
    }
    text(' ');
    if (s.event === 11) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">TENDSTIM CRATE</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/tendstimb.png');
      text(' ');
    }
    text(' ');
    if (s.event === 12) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DOCTOR\'S KIT</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/doctorbig.png');
      text(' ');
    }
    text(' ');
    if (s.event === 13) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">ROPES</div></strong></center>' + '<br>',
      );
      image(s.imgpath + 'Stuff/rope.png');
      text(' ');
    }
    text(' ');
    if (s.event === 14) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HEALING OINTMENT</div></strong>' +
          '</center><br><br>',
      );
      image(s.imgpath + 'Stuff/ointment.png');
      text(' ');
    }
    text(' ');
    if (s.event === 15) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">IMPERIAL FLOWERS</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/impflowers.png');
      text(' ');
    }
    text(' ');
    if (s.event === 16) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">ELIXIR OF SERENITY</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/advoc.png');
      text(' ');
    }
    text(' ');
    if (s.event === 17) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">THE RAIKAN GALE</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/gale.png');
      text(' ');
    }
    text(' ');
    if (s.event === 18) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">REVITAL</div></strong></center>' + '<br>',
      );
      image(s.imgpath + 'Stuff/revital.png');
      text(' ');
    }
    text(' ');
    if (s.event === 20) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">BUTT PLUG (SMALL)</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/plug1.png');
      text(' ');
    }
    text(' ');
    if (s.event === 21) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">BUTT PLUG (LARGE)</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/plug2.png');
      text(' ');
    }
    text(' ');
    if (s.event === 22) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">THE GOLIATH</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/plug3.png');
      text(' ');
    }
    text(' ');
    if (s.event === 23) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LEATHER COLLAR</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/collar.png');
      text(' ');
    }
    text(' ');
    if (s.event === 24) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">CHASTITY BELT</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/cha.png');
      text(' ');
    }
    text(' ');
    if (s.event === 25) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DILDO BELT</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/cha2.png');
      text(' ');
    }
    text(' ');
    if (s.event === 30) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GREAT SWORD</div></strong>' +
          '</center><br><br>',
      );
      image(s.imgpath + 'Stuff/gsword.png');
      text(' ');
    }
    text(' ');
    if (s.event === 31) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">PIPE GUN</div></strong>' +
          '</center><br><br><br><br>',
      );
      image(s.imgpath + 'Stuff/prifle.png');
      text(' ');
    }
    text(' ');
    if (s.event === 32) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">.50 cal RIFLE</div></strong>' +
          '</center><br><br><br>',
      );
      image(s.imgpath + 'Stuff/50c.png');
      text(' ');
    }
    text(' ');
    if (s.event === 113) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">PLASMA RIFLE</div></strong>' +
          '</center><br><br><br>',
      );
      image(s.imgpath + 'Stuff/plasma.png');
      text(' ');
    }
    text(' ');
    if (s.event === 34) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">AUTOMATIC RIFLE</div></strong>' +
          '</center><br><br><br>',
      );
      image(s.imgpath + 'Stuff/autorifle.png');
      text(' ');
    }
    text(' ');
    if (s.event === 35) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">WAKIZASHI</div></strong>' +
          '</center><br><br><br>',
      );
      image(s.imgpath + 'Stuff/waki.png');
      text(' ');
    }
    text(' ');
    if (s.event === 36) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SPEAR</div></strong></center>' +
          '<br><br><br>',
      );
      image(s.imgpath + 'Stuff/spear.png');
      text(' ');
    }
    text(' ');
    if (s.event === 37) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SHOTGUN</div></strong></center>' +
          '<br><br><br>',
      );
      image(s.imgpath + 'Stuff/shotgun.png');
      text(' ');
    }
    text(' ');
    if (s.event === 38) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">RIFLE</div></strong></center>' +
          '<br><br><br>',
      );
      image(s.imgpath + 'Stuff/rifle.png');
      text(' ');
    }
    text(' ');
    if (s.event === 39) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">COILGUN</div></strong></center>' +
          '<br><br><br>',
      );
      image(s.imgpath + 'Stuff/coil.png');
      text(' ');
    }
    text(' ');
    if (s.event === 50) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">TEXTILES</div></strong>' +
          '</center><br><br><br>',
      );
      image(s.imgpath + 'Stuff/textilebig.png');
      text(' ');
    }
    text(' ');
    if (s.event === 51) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SCRAP CLOTH</div></strong>' +
          '</center><br><br><br>',
      );
      image(s.imgpath + 'Stuff/clothbig.png');
      text(' ');
    }
    text(' ');
    if (s.event === 52) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GOLD INGOT</div></strong>' +
          '</center><br><br><br>',
      );
      image(s.imgpath + 'Stuff/goldbig.png');
      text(' ');
    }
    text(' ');
    if (s.event === 53) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HANDHELD COMPUTER III</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/comp3.png');
      text(' ');
    }
    text(' ');
    if (s.event === 90) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">AMMO PACK (9mm)</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/ammo.png');
      text(' ');
    }
    text(' ');
    if (s.event === 91) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">AMMO PACK (30-06)</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/ammo.png');
      text(' ');
    }
    text(' ');
    if (s.event === 92) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">IKORIA PLANT SEEDS</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/ikoria.png');
      text(' ');
    }
    text(' ');
    if (s.event === 93) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DANUGAH SPORES</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/danugah.png');
      text(' ');
    }
    text(' ');
    if (s.event === 94) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LECTRIC SEEDS</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/lectric.png');
      text(' ');
    }
    text(' ');
    if (s.event === 100) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HEALTH IMPLANT MARK III</div>' +
          '</strong></center><br><br>',
      );
      image(s.imgpath + '/Stuff/maxh.png');
      text(' ');
    }
    text(' ');
    if (s.event === 101) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">STRYKER IMPLANT</div></strong>' +
          '</center><br><br>',
      );
      image(s.imgpath + '/Stuff/stryker.png');
      text(' ');
    }
    text(' ');
    if (s.event === 110) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">H.U.L.C. ARMOR</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/hulc.png');
      text(' ');
    }
    text(' ');
    if (s.event === 111) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">H.U.L.C. ARMOR (NPCs)</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/hulc.png');
      text(' ');
    }
    text(' ');
    if (s.event === 112) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GRENADE LAUNCHER</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/gl.png');
      text(' ');
    }
    text(' ');
    if (s.event === 120) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">NEURACLEAN</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/neura.png');
      text(' ');
    }
    text(' ');
    if (s.event === 121) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">MINDMANCER</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/breaker.png');
      text(' ');
    }
    text(' ');
    if (s.event === 122) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">STARGATE CYLINDER</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/gateart.png');
      text(' ');
    }
    text(' ');
    if (s.event === 123) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HAZE PILLS</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/haze.png');
      text(' ');
    }
    text(' ');
    if (s.event === 124) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">H.U.L.C. ARMOR (PART)</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/hulcpartsbig.png');
      text(' ');
    }
    text(' ');
    if (s.event === 143 || s.event === 153) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">PADDED ARMOR</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/armorpadded.png');
      text(' ');
    }
    text(' ');
    if (s.event === 142 || s.event === 152) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LEATHER ARMOR</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/armorleather.png');
      text(' ');
    }
    text(' ');
    if (s.event === 141 || s.event === 151) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HEAVY LEATHER ARMOR</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/armorhleather.png');
      text(' ');
    }
    text(' ');
    if (s.event === 140 || s.event === 150) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">COMBAT ARMOR</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/armorcombat.png');
      text(' ');
    }
    text(' ');
    if (s.event === 144 || s.event === 154) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">COMBAT WEAVE</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/armorweave.png');
      text(' ');
    }
    text(' ');
    if (s.event === 145 || s.event === 155) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DURAPLATE ARMOR</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/armordura.png');
      text(' ');
    }
    text(' ');
    if (s.event === 156) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">STEALTH ARMOR</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/slstealthbig.png');
      text(' ');
    }
    text(' ');
    if (s.event === 165) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">ARMCHAIR</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/armchair.png');
      text(' ');
    }
    text(' ');
    if (s.event === 166) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SOFA</div></strong></center>' + '<br>',
      );
      image(s.imgpath + 'Stuff/sofa.png');
      text(' ');
    }
    text(' ');
    if (s.event === 167) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LUXURIOUS SOFA</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/sofalux.png');
      text(' ');
    }
    text(' ');
    if (s.event === 168) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">BOOKSHELF</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/bookshelf.png');
      text(' ');
    }
    text(' ');
    if (s.event === 169) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SINGLE BED</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/bedsingle.png');
      text(' ');
    }
    text(' ');
    if (s.event === 170) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DOUBLE BED</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/beddouble.png');
      text(' ');
    }
    text(' ');
    if (s.event === 171) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DINNER SET</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/dinnerset.png');
      text(' ');
    }
    text(' ');
    if (s.event === 172) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">WORK DESK</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/desk.png');
      text(' ');
    }
    text(' ');
    if (s.event === 180) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">FORGED DOCUMENTS</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/document.png');
      text(' ');
    }
    text(' ');
    if (s.event === 182) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">PROSPECTING GEAR</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/prospect.png');
      text(' ');
    }
    text(' ');
    if (s.event === 183) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GREAT AXE</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/gaxe.png');
      text(' ');
    }
    text(' ');
    if (s.event === 184) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">WEGA ARMOR</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/armorwega.png');
      text(' ');
    }
    text(' ');
    if (s.event === 185) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">WEGA ARMOR (NPCs)</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/armorwega.png');
      text(' ');
    }
    text('  ');
    if (s.event === 186 && setup.raanaExpandedEnabledV1677('katana')) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DUAL POWER KATANA</div>' +
          '</strong></center><br><img src="Mods/HouseWars/Dual-Katana.png"> ',
      );
    }
    text(' ');
    if (s.event === 187) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">NANITES</div></strong></center>' + '<br>',
      );
      image(s.imgpath + 'Stuff/nanites.png');
      text(' ');
    }
    text(' ');
    if (s.event === 188) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GOLD NECKLACE</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/necklace3.png');
      text(' ');
    }
    text(' ');
    if (s.event === 189) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">DIAMOND NECKLACE</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/necklace4.png');
      text(' ');
    }
    text(' ');
    if (s.event === 190) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">EMBRYL NECKLACE</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/necklace5.png');
      text(' ');
    }
    text(' ');
    if (s.event === 191) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">TRAINING CLOTHES</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/riding.png');
      text(' ');
    }
    text(' ');
    if (s.event === 192) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">HOLIDAY DRESS</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/holiday.png');
      text(' ');
    }
    text(' ');
    if (s.event === 193) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">MEGA BED</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/bedmega.png');
      text(' ');
    }
    text(' ');
    if (s.event === 194) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">MAID DRESS</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/maid.png');
      text(' ');
    }
    text(' ');
    if (s.event === 195) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">FOOTMAN\'S SUIT</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/suit.png');
      text(' ');
    }
    text(' ');
    if (s.event === 196) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GUNPOWDER</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/gpow.png');
      text(' ');
    }
    text(' ');
    if (s.event === 197) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">LEATHER</div></strong></center>' + '<br>',
      );
      image(s.imgpath + 'Stuff/leatherbig.png');
      text(' ');
    }
    text(' ');
    if (s.event === 198) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SKINS</div></strong></center>' + '<br>',
      );
      image(s.imgpath + 'Stuff/skins.png');
      text(' ');
    }
    text(' ');
    if (s.event === 199) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">MERCHANDISE</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/swag.png');
      text(' ');
    }
    text(' ');
    if (s.event === 200) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">COURTIER\'S BATCH</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/wegacrate.png');
      text(' ');
    }
    text(' ');
    if (s.event === 201) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">CYBER CANNON</div></strong>' +
          '</center><br><br><br>',
      );
      image(s.imgpath + 'Weapons/cybercannon2.png');
      text(' ');
    }
    text(' ');
    if (s.event === 202) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">GOLD</div></strong></center>' + '<br>',
      );
      image(s.imgpath + 'Stuff/goldbig.png');
      text(' ');
    }
    text(' ');
    if (s.event === 203) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SPARTAN COMPANY HELMET</div>' +
          '</strong></center><br>',
      );
      image(s.imgpath + 'Stuff/spartan.png');
      text(' ');
    }
    text(' ');
    if (s.event === 204) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">R-55 REVOLVER</div></strong>' +
          '</center><br><br><br>',
      );
      image(s.imgpath + 'Stuff/r55.png');
      text(' ');
    }
    text(' ');
    if (s.event === 205) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">MINIGUN</div></strong></center>' +
          '<br><br><br>',
      );
      image(s.imgpath + 'Weapons/minigun.png');
      text(' ');
    }
    text(' ');
    if (s.event === 206) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">THE MARE</div></strong>' +
          '</center><br><br><br>',
      );
      image(s.imgpath + 'Stuff/themare.png');
      text(' ');
    }
    text(' ');
    if (s.event === 207) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">SUNDERING MINDS</div></strong>' +
          '</center><br><br><br>',
      );
      image(s.imgpath + 'Stuff/sundering.png');
      text(' ');
    }
    text(' ');
    if (s.event === 208) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">CLOTHES BOX</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/skimpybox.png');
      text(' ');
    }
    text(' ');
    if (s.event === 209) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">FORMAL SUIT</div></strong>' +
          '</center><br>',
      );
      image(s.imgpath + 'Stuff/suit.png');
      text(' ');
    }
    text(' ');
    if (s.event === 210) {
      html(
        '<center><div class="vsmalltex"><br></div><strong><div class="bigtex">ROBE (MC ONLY)</div></strong>' +
          '</center>',
      );
      image(s.imgpath + 'Stuff/robe.png');
      text(' ');
    }
  });
  if (setup.raanaModuleEnabledV16146('custom_trading')) {
    el('div', { class: 'raana-shop-qty' }, () => {
      el('center', {}, () => {
        html('<strong>Quantity (stackable items):</strong> ');
        numberbox('_raanaShopQty', 1);
      });
    });
    html('<div class="tex4px"><br></div>');
  }
  text(' ');
  if (s.event === 199999) {
    t.price = s.foodprice;
    t.cap = 1000;
    if (s.wopos === 7 || s.wopos === 4) {
      text(' ');
      t.cap = s.foodlimit[0];
      text(' ');
    }
    if (t.ham === true) {
      text(' ');
      if (s.blackchar !== undefined && s.blackchar2 !== undefined) {
        t.price -= 3;
      }
      text(' ');
      t.cap = s.hamcap[0];
      text(' ');
    }
    if (t.price <= 1) {
      t.price = 2;
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        html('<em>Food for the hungry. A batch of ten rations.</em>');
        t.fprice = t.price *= 10;
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.fprice) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.fprice));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.fprice));
                text(')');
              });
            });
          }
          html(' <strong>MARKET SUPPLY:</strong> ');
          print(setup.formatNumber(t.cap));
          html('<br><br>');
          if (s.cash >= t.fprice && t.cap >= 10) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.fprice;
                s.foodstuff += 10;
                s.removebutt = true;
                s.event = 1;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          if (t.ham === true) {
            s.hamcap[0] -= 10;
          }
          if (s.wopos === 7 || s.wopos === 4) {
            s.foodlimit[0] -= 10;
          }
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 1;
            text(' ');
            s.removebutt = false;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 1) {
    t.backev = 1;
    if (s.removebutt === true && s.ratiobuy >= 1) {
      text(' ');
      if (t.ham === true) {
        s.hamcap[0] -= s.ratiobuy;
      }
      text(' ');
      if (s.wopos === 7 || s.wopos === 4) {
        s.foodlimit[0] -= s.ratiobuy;
      }
      text(' ');
    }
    delete s.ratiobuy;
    t.price = s.foodprice;
    t.cap = 1000;
    if (s.wopos === 7 || s.wopos === 4) {
      text(' ');
      t.cap = s.foodlimit[0];
      text(' ');
    }
    if (t.ham === true) {
      text(' ');
      if (s.blackchar !== undefined && s.blackchar2 !== undefined) {
        t.price -= 3;
      }
      text(' ');
      t.cap = s.hamcap[0];
      text(' ');
    }
    if (t.price <= 1) {
      t.price = 2;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        show(t.price, '_price');
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.foodstuff));
      html(' units<br><strong>Market supply:</strong> ');
      print(setup.formatNumber(t.cap));
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price && t.cap >= 1) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.foodstuff += 1;
            s.removebutt = true;
            s.event = t.backev;
            s.ratiobuy = 1;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x1</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10 && t.cap >= 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.foodstuff += 10;
            s.removebutt = true;
            s.event = t.backev;
            s.ratiobuy = 10;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 50 && t.cap >= 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.foodstuff += 50;
            s.removebutt = true;
            s.event = t.backev;
            s.ratiobuy = 50;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500 && t.cap >= 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.foodstuff += 500;
            s.removebutt = true;
            s.event = t.backev;
            s.ratiobuy = 500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500 && t.cap >= 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.foodstuff += 2500;
            s.removebutt = true;
            s.event = t.backev;
            s.ratiobuy = 2500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 2) {
    t.price = 20;
    t.okcap = true;
    t.cap = 1000;
    if (t.ham === true) {
      text(' ');
      if (s.blackchar !== undefined && s.blackchar2 !== undefined) {
        t.price -= 8;
      }
      text(' ');
      if (s.crew >= 4) {
        t.price -= 1;
      }
      text(' ');
      if (s.quest_cat >= 23) {
        t.price -= 2;
      }
      text(' ');
      t.cap = s.hamcap[1];
      text(' ');
      if (s.hamcap[1] <= 0) {
        t.okcap = false;
      }
      text('  ');
    }
    if (s.manipulate >= 80) {
      t.price -= 1;
    }
    if (s.manipulate >= 130) {
      t.price -= 1;
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        html('<em>Pelts (x5) from witter scards and giant squirrels. </em>');
        t.fprice = t.price *= 5;
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.fprice) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.fprice, '_fprice');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.fprice, '_fprice');
                text(')');
              });
            });
          }
          html(' <strong>MARKET SUPPLY:</strong> ');
          show(t.cap, '_cap');
          html('<br><br>');
          if (s.cash >= t.fprice && t.okcap === true) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.fprice;
                s.pelts += 5;
                s.removebutt = true;
                s.event = 2;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          if (t.ham === true) {
            s.hamcap[1] -= 5;
          }
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 2;
            text(' ');
            s.removebutt = false;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 3) {
    t.price = 20000;
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 10000;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 5000;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 3000;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 3000;
    }
    if (s.wopos === 81) {
      t.price -= 1500;
    }
    if (s.raien1 === undefined) {
      t.price -= 1500;
    }
    el('div', { class: 'row' }, () => {
      html('<div class="vendorinfonew"> <em>A large (x5,000) batch of gunpowder. </em> </div>');
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.gpow += 5000 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 3;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.gpow += 5000;
                  s.removebutt = true;
                  s.event = 3;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 3;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 4) {
    t.price = 18;
    t.cap = s.steelcap;
    if (s.wopos === 72) {
      text(' ');
      if (t.aimaff >= 3) {
        t.price -= 1;
      }
      text(' ');
      if (t.merclevel >= 2) {
        t.price -= 1;
      }
      text(' ');
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 5;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 2;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 2;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 1;
    }
    if (t.cap <= 500000) {
      t.price += 10;
    }
    if (t.cap <= 50000) {
      t.price += 10;
    }
    if (t.cap <= 500) {
      t.price += 20;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        show(t.price, '_price');
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.steel));
      html(' units<br><strong>Market supply:</strong> ');
      print(setup.formatNumber(t.cap));
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price && s.steelcap >= 1) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.steel += 1;
            s.removebutt = true;
            s.event = 4;
            s.steelcap -= 1;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10 && s.steelcap >= 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.steel += 10;
            s.removebutt = true;
            s.event = 4;
            s.steelcap -= 10;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 50 && s.steelcap >= 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.steel += 50;
            s.removebutt = true;
            s.event = 4;
            s.steelcap -= 50;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500 && s.steelcap >= 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.steel += 500;
            s.removebutt = true;
            s.event = 4;
            s.steelcap -= 500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500 && s.steelcap >= 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.steel += 2500;
            s.removebutt = true;
            s.event = 4;
            s.steelcap -= 2500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 5) {
    t.backev = 5;
    t.price = 3;
    t.cap = s.connectcap;
    if (s.wopos === 72) {
      text(' ');
      if (t.merclevel >= 2) {
        t.price -= 1;
      }
      text(' ');
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 2;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 1;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 1;
    }
    if (t.cap <= 500000) {
      t.price += 4;
    }
    if (t.cap <= 50000) {
      t.price += 2;
    }
    if (t.cap <= 500) {
      t.price += 2;
    }
    if (t.price < 1) {
      t.price = 1;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        show(t.price, '_price');
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.connect));
      html(' units<br><strong>Market supply:</strong> ');
      print(setup.formatNumber(t.cap));
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price && s.connectcap >= 1) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.connect += 1;
            s.removebutt = true;
            s.event = t.backev;
            s.connectcap -= 1;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10 && s.connectcap >= 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.connect += 10;
            s.removebutt = true;
            s.event = t.backev;
            s.connectcap -= 10;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 50 && s.connectcap >= 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.connect += 50;
            s.removebutt = true;
            s.event = t.backev;
            s.connectcap -= 50;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500 && s.connectcap >= 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.connect += 500;
            s.removebutt = true;
            s.event = t.backev;
            s.connectcap -= 500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500 && s.connectcap >= 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.connect += 2500;
            s.removebutt = true;
            s.event = t.backev;
            s.connectcap -= 2500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 6) {
    t.price = 3;
    t.cap = s.woodcap;
    if (t.cap <= 500000) {
      t.price += 4;
    }
    if (t.cap <= 50000) {
      t.price += 2;
    }
    if (t.cap <= 500) {
      t.price += 2;
    }
    if (s.mch.yardslot20.lumberav <= 99999) {
      t.price += 1;
    }
    if (s.mch.yardslot20.lumberav <= 99) {
      t.price += 2;
    }
    if (s.faction.ikaanos.control <= 4) {
      t.price += 2;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price += 1;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        show(t.price, '_price');
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.wood));
      html(' units<br><strong>Market supply:</strong> ');
      print(setup.formatNumber(t.cap));
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price && s.woodcap >= 1) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.wood += 1;
            s.removebutt = true;
            s.event = 6;
            s.woodcap -= 1;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10 && s.woodcap >= 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.wood += 10;
            s.removebutt = true;
            s.event = 6;
            s.woodcap -= 10;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 50 && s.woodcap >= 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.wood += 50;
            s.removebutt = true;
            s.event = 6;
            s.woodcap -= 50;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500 && s.woodcap >= 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.wood += 500;
            s.removebutt = true;
            s.event = 6;
            s.woodcap -= 500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500 && s.woodcap >= 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.wood += 2500;
            s.removebutt = true;
            s.event = 6;
            s.woodcap -= 2500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 7) {
    t.backev = 7;
    t.price = 450;
    if (s.duracap === undefined) {
      s.duracap = random(20000, 34000);
    }
    if (s.wopos === 72) {
      text(' ');
      if (t.aimaff >= 20) {
        t.price -= 30;
        t.okaim = true;
      }
      text(' ');
      if (t.merclevel >= 4) {
        t.price -= 75;
        t.okaim = true;
      }
      text(' ');
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 50;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 25;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 50;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 50;
    }
    if (s.duracap <= 10000) {
      t.price += 250;
    }
    if (s.duracap <= 4000) {
      t.price += 250;
    }
    if (s.duracap <= 1000) {
      t.price += 250;
    }
    if (s.duracap <= 500) {
      t.price += 500;
    }
    if (s.duracap <= 0) {
      t.price += 25000;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        show(t.price, '_price');
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.durasteel));
      html(' units<br><strong>Market supply:</strong> ');
      print(setup.formatNumber(s.duracap));
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price && s.duracap >= 1) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.durasteel += 1;
            s.removebutt = true;
            s.event = t.backev;
            s.duracap -= 1;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10 && s.duracap >= 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.durasteel += 10;
            s.removebutt = true;
            s.event = t.backev;
            s.duracap -= 10;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 50 && s.duracap >= 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.durasteel += 50;
            s.removebutt = true;
            s.event = t.backev;
            s.duracap -= 50;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500 && s.duracap >= 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.durasteel += 500;
            s.removebutt = true;
            s.event = t.backev;
            s.duracap -= 500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500 && s.duracap >= 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.durasteel += 2500;
            s.removebutt = true;
            s.event = t.backev;
            s.duracap -= 2500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 8) {
    t.backev = 8;
    t.price = 900;
    if (s.pcorescap === undefined) {
      s.pcorescap = random(5000, 6400);
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 100;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 50;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 50;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 100;
    }
    if (s.pcorescap <= 3000) {
      t.price += 100;
    }
    if (s.pcorescap <= 1000) {
      t.price += 250;
    }
    if (s.pcorescap <= 200) {
      t.price += 500;
    }
    if (s.pcorescap <= 0) {
      t.price += 6000;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        print(setup.formatNumber(t.price));
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.pcores));
      html(' units<br><strong>Market supply:</strong> ');
      print(setup.formatNumber(s.pcorescap));
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price && s.pcorescap >= 1) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.pcores += 1;
            s.removebutt = true;
            s.event = t.backev;
            s.pcorescap -= 1;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10 && s.pcorescap >= 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.pcores += 10;
            s.removebutt = true;
            s.event = t.backev;
            s.pcorescap -= 10;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 50 && s.pcorescap >= 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.pcores += 50;
            s.removebutt = true;
            s.event = t.backev;
            s.pcorescap -= 50;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500 && s.pcorescap >= 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.pcores += 500;
            s.removebutt = true;
            s.event = t.backev;
            s.pcorescap -= 500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500 && s.pcorescap >= 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.pcores += 2500;
            s.removebutt = true;
            s.event = t.backev;
            s.pcorescap -= 2500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 9) {
    t.price = 12000;
    if (s.diff === 3) {
      t.price += 1500;
    }
    if (s.worldstart === 2) {
      t.price += 1500;
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 2000;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 250;
    }
    if (s.faction.ikaanos.control <= 4) {
      t.price += 1200;
    }
    if (s.back_doc === 3) {
      t.price *= 0.75;
    }
    t.price = Math.round(t.price);
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>x20 syringe dispensers filled with overclocked healing nanites. <br>' +
          '<div class="tex10px"><br></div>Restores <strong>20 Health points</strong>' +
          ' in under three seconds. <br><div class="tex10px"><br></div>' +
          ' Can be used in combat if either the MC or an NPC has <strong>Medicine 60+</strong>. </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownstima += 20 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 9;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownstima += 20;
                  s.removebutt = true;
                  s.event = 9;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 9;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 10) {
    t.price = 60;
    if (s.mcpower >= 8 && s.wopos === 4) {
      t.price = 45;
    }
    if (s.hroo_disp >= 50 && s.wopos === 4) {
      text(' ');
      t.price -= 3;
      text(' ');
    }
    if (s.hroo_disp >= 100 && s.wopos === 4) {
      text(' ');
      t.price -= 3;
      text(' ');
    }
    if (s.background === 104) {
      t.price -= 3;
    }
    if (s.diff === 3) {
      t.price += 15;
    }
    if (s.worldstart === 2) {
      text(' ');
      t.price += 15;
      text(' ');
      if (s.days >= 300) {
        t.price += 10;
      }
      text(' ');
      if (s.days >= 800) {
        t.price += 15;
      }
      text(' ');
      if (s.days >= 1200) {
        t.price += 15;
      }
      text(' ');
    }
    if (s.stimcontrol[0] <= 10) {
      t.price += 50;
    }
    if (s.stimcontrol[0] <= 50) {
      t.price += 25;
    }
    if (s.stimcontrol[0] <= 100) {
      t.price += 10;
    }
    if (s.stimcontrol[0] >= 151) {
      t.price -= 10;
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 60;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 25;
    }
    if (s.faction.ikaanos.control <= 4) {
      t.price += 12;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 8;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 8;
    }
    if (s.faction.ikaanos.control >= 90) {
      t.price -= 8;
    }
    if (s.back_doc === 3) {
      t.price *= 0.75;
    }
    if (t.price <= 10) {
      t.price = 10;
    }
    t.price = Math.round(t.price);
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A nanite-infused fast-healing substance. Extremely antiseptic. Closes wounds in a matter of minutes. <br>' +
          '<br>Restores <strong>20 Health points.</strong></em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html(' <strong>SUPPLY:</strong> ');
          if (s.stimcontrol[0] <= 60) {
            html('<div class="red">Scarce!</div>');
          }
          if (s.stimcontrol[0] >= 61 && s.stimcontrol[0] <= 150) {
            text('Normal');
          }
          if (s.stimcontrol[0] >= 151) {
            html('<div class="green">Abundant</div>');
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownstimb += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 10;
                  s.stimcontrol[0] -= 1 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownstimb += 1;
                  s.removebutt = true;
                  s.event = 10;
                  s.stimcontrol[0] -= 1;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 10;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 11) {
    t.price = 1000;
    if (s.mcpower >= 12 && s.wopos === 4) {
      t.price = 800;
    }
    if (s.hroo_disp >= 50 && s.wopos === 4) {
      text(' ');
      t.price -= 25;
      text(' ');
    }
    if (s.hroo_disp >= 100 && s.wopos === 4) {
      text(' ');
      t.price -= 25;
      text(' ');
    }
    if (s.background === 104) {
      t.price -= 50;
    }
    if (s.diff === 3) {
      t.price += 300;
    }
    if (s.worldstart === 2) {
      text(' ');
      t.price += 250;
      text(' ');
      if (s.days >= 300) {
        t.price += 200;
      }
      text(' ');
      if (s.days >= 800) {
        t.price += 300;
      }
      text(' ');
      if (s.days >= 1200) {
        t.price += 300;
      }
      text(' ');
    }
    if (s.stimcontrol[0] <= 10) {
      t.price += 800;
    }
    if (s.stimcontrol[0] <= 50) {
      t.price += 250;
    }
    if (s.stimcontrol[0] <= 100) {
      t.price += 300;
    }
    if (s.stimcontrol[0] >= 151) {
      t.price -= 200;
    }
    if (s.wopos === 72) {
      text(' ');
      if (t.aimaff >= 10) {
        t.price -= 20;
      }
      text(' ');
      if (t.aimaff >= 30) {
        t.price -= 20;
      }
      text(' ');
      if (t.craftlevel >= 2) {
        t.price -= 35;
      }
      text(' ');
      if (t.merclevel >= 2) {
        t.price -= 35;
      }
      text(' ');
      if (t.craftlevel >= 3) {
        t.price -= 45;
      }
      text(' ');
      if (t.merclevel >= 3) {
        t.price -= 45;
      }
      text(' ');
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 1000;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 500;
    }
    if (s.faction.ikaanos.control <= 4) {
      t.price += 250;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 200;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 250;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 30;
    }
    if (s.faction.ikaanos.control >= 90) {
      t.price -= 200;
    }
    if (s.back_doc === 3) {
      t.price *= 0.75;
    }
    t.price = Math.round(t.price);
    if (t.price <= 200) {
      t.price = 200;
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        el('em', {}, () => {
          text('A crate of 20 tendstims manufactured ');
          if (s.wopos === 72) {
            text("in Aimee's medical laboratory");
          } else {
            text("at the Mastersphere's pristine laboratories");
          }
          text('. ');
        });
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html(' <strong>SUPPLY:</strong> ');
          if (s.stimcontrol[0] <= 60) {
            html('<div class="red">Scarce!</div>');
          }
          if (s.stimcontrol[0] >= 61 && s.stimcontrol[0] <= 150) {
            text('Normal');
          }
          if (s.stimcontrol[0] >= 151) {
            html('<div class="green">Abundant</div>');
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownstimb += 20 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 11;
                  s.stimcontrol[0] -= 20 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownstimb += 20;
                  s.removebutt = true;
                  s.event = 11;
                  s.stimcontrol[0] -= 20;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 11;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 12) {
    t.price = 8000;
    if (s.wopos === 72) {
      text(' ');
      if (t.aimaff >= 30) {
        t.price -= 1000;
      }
      text(' ');
      if (t.merclevel >= 2) {
        t.price -= 500;
      }
      text(' ');
    }
    if (s.worldstart === 2) {
      t.price += 800;
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        el('em', {}, () => {
          if (s.wopos === 72) {
            text("A crate of 10 Doctors' kits. Brand new.");
          } else {
            text("A crate of 10 Doctor's kits. Bought from Crystal Heights contacts. NOS. ");
          }
        });
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.owndoctor += 10 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 12;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.owndoctor += 10;
                  s.removebutt = true;
                  s.event = 12;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 12;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 13) {
    t.price = 100;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "A bag of (x5) ropes. An adventurer's or scavenger's best friend. Used for securing captured slaves, wilderness survival and similar situations.</em>" +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownrope += 5 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 13;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownrope += 5;
                  s.removebutt = true;
                  s.event = 13;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 13;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 14) {
    t.price = 320;
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 100;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 5;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 3;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 3;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A fast-acting salve that restores sexual wear, burn marks and reduces pain. <br><br>' +
          'This batch provides x20 doses.</em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.price;
                s.ownointment += 20;
                s.removebutt = true;
                s.event = 14;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 14;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 15) {
    t.price = 900;
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 200;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 50;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 30;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 70;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "A bouquet of Raikan's famous imperial flowers - a unique Earth-Raanic hybrid that not even the laboratories at The Mastersphere were able to engineer.<br>" +
          '<br>Provides a noticeable <strong>Happiness boost</strong> when given as a gift.</em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownimpflowers += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 15;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownimpflowers += 1;
                  s.removebutt = true;
                  s.event = 15;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 15;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 16) {
    t.price = 1300;
    if (s.ownadvoc === undefined) {
      s.ownadvoc = 0;
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 200;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 50;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 30;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 70;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A powerful applicant based on the indigenous Suria plant. One dose decreases <strong>' +
          'Anger (-2)</strong> and boosts <strong>Stamina points (+25)</strong>' +
          ". There's also a 50% chance to decrease an NPC's Advocate Trait Value by one point per use. </em>" +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownadvoc += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 16;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownadvoc += 1;
                  s.removebutt = true;
                  s.event = 16;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 16;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 17) {
    t.price = 3000;
    if (s.owngale === undefined) {
      s.owngale = 0;
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 200;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 50;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 30;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 70;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A powerful ointment with psychotropic effects. Increases Happiness and has a 50% chance of lowering WILLPOWER by one point per use down to a minimum of 20.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.owngale += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 17;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.owngale += 1;
                  s.removebutt = true;
                  s.event = 17;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 17;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 18) {
    t.price = 16000;
    t.credcost = 1500;
    if (s.diff >= 3) {
      t.price += 1000;
    }
    if (s.boughtyouth === undefined) {
      s.boughtyouth = 0;
    }
    if (s.boughtyouth >= 5) {
      text(' ');
      t.price += 2000;
      text(' ');
      t.credcost += 200;
      text(' ');
    }
    if (s.boughtyouth >= 15) {
      text(' ');
      t.price += 2000;
      text(' ');
      t.credcost += 200;
      text(' ');
    }
    if (s.boughtyouth >= 25) {
      text(' ');
      t.price += 3000;
      text(' ');
      t.credcost += 200;
      text(' ');
    }
    if (s.boughtyouth >= 50) {
      text(' ');
      t.price += 5000;
      text(' ');
      t.credcost += 400;
      text(' ');
    }
    if (s.boughtyouth >= 100) {
      text(' ');
      t.price += 9000;
      text(' ');
      t.credcost += 200;
      text(' ');
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "Five doses of Revital - a 23rd century nanite-tech phenomenon that slows down aging by 99.99%. Each dose affects the user's T-cells for one year.  </em>" +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seestuff !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 18;
            });
          });
          if (s.cash >= t.price && s.credit >= t.credcost) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                  s.event = 18;
                  s.cash -= t.price * t.raanaQty;
                  s.ownyouth += 5 * t.raanaQty;
                  s.removebutt = true;
                  s.credit -= t.credcost * t.raanaQty;
                  s.boughtyouth += 5 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 18;
                  s.cash -= t.price;
                  s.ownyouth += 5;
                  s.removebutt = true;
                  s.credit -= t.credcost;
                  s.boughtyouth += 5;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Effect:</strong> 365 days <br>');
            fadeIn('1s', () => {
              html(' <strong>Side effects:</strong> None*<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Remaining batches:</strong><div class="red">Limited</div>');
            });
          });
          timed('1s', () => {
            html('<br><br>');
            if (s.cash >= t.price && s.credit >= t.credcost) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                    s.event = 18;
                    s.cash -= t.price * t.raanaQty;
                    s.ownyouth += 5 * t.raanaQty;
                    s.removebutt = true;
                    s.credit -= t.credcost * t.raanaQty;
                    s.boughtyouth += 5 * t.raanaQty;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 18;
                    s.cash -= t.price;
                    s.ownyouth += 5;
                    s.removebutt = true;
                    s.credit -= t.credcost;
                    s.boughtyouth += 5;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Batch added to inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.1s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 18;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 20) {
    t.price = 20;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A standard butt plug for beginner to intermediate training sessions.</em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html(' <strong>Maximum girth:</strong> ');
          if (s.measure === 2) {
            text('1 inch');
          } else {
            text('2.5 cm');
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownaplug1 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 20;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownaplug1 += 1;
                  s.removebutt = true;
                  s.event = 20;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 20;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 21) {
    t.price = 40;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A large butt plug for advanced training sessions. May cause pain and discomfort if used by inexperienced or Delicate persons.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html(' <strong>Maximum girth:</strong> ');
          if (s.measure === 2) {
            text('1.6 inches');
          } else {
            text('4 cm');
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownaplug2 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 21;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownaplug2 += 1;
                  s.removebutt = true;
                  s.event = 21;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 21;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 22) {
    t.price = 100;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'The Goliath is primarily a sexual punishment device. Can also be used for very advanced anal training sessions. Causes severe pain and discomfort if applied to persons with an Anal proficiency below 90. </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html(' <strong>Maximum girth:</strong> ');
          if (s.measure === 2) {
            text('3.5 inches');
          } else {
            text('8.8 cm');
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownaplug3 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 22;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownaplug3 += 1;
                  s.removebutt = true;
                  s.event = 22;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 22;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 23) {
    t.price = 160;
    if (s.wopos === 14) {
      t.price += 40;
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        el('em', {}, () => {
          text(
            "A standard slave attire that tells a visitor or passer-by about the wearer's social status. This device has a small daily chance (15%) of lowering an NPC's WILLPOWER. ",
          );
          if (s.wopos === 14) {
            text('This particular collar is blessed by a prominent slave owner, according to Nikolai.');
          }
        });
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.owncollar += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 23;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.owncollar += 1;
                  s.removebutt = true;
                  s.event = 23;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 23;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text('  ');
  if (s.event === 24) {
    t.price = 450;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A chastity belt with a sturdy iron lock. Keeps the wearer from engaging in anal and vaginal sex without your approval. Disables Conclude Day self-gratification.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.owncha += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 24;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.owncha += 1;
                  s.removebutt = true;
                  s.event = 24;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 24;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text('  ');
  if (s.event === 25) {
    t.price = 600;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A chastity belt with a sturdy iron lock that keeps the wearer from engaging in anal and vaginal sex without your approval. Disables Conclude Day self-gratification. <br>' +
          '<br> Equipped with two rubber dildos. </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.owncha2 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 25;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.owncha2 += 1;
                  s.removebutt = true;
                  s.event = 25;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 25;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 30) {
    t.price = 7000;
    if (s.worldstart >= 1) {
      t.price += 500;
    }
    if (s.diff >= 3) {
      t.price += 1000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A solid DuraSteel two-handed sword, forged by the mastersmiths of Crystal Heights.  <br>' +
          '<div class="tex8px"><br></div>' +
          ' Using this weapon with a STRENGTH value below 75 adds a noticeable damage penalty. Power strikes receive a +10 damage modification.  </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 30;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 30;
                  s.cash -= t.price * t.raanaQty;
                  s.owngsword += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 30;
                  s.cash -= t.price;
                  s.owngsword += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 30;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +38 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> Yes<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Speed:</strong> Slow ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 30;
                    s.cash -= t.price * t.raanaQty;
                    s.owngsword += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 30;
                    s.cash -= t.price;
                    s.owngsword += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 31) {
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'An simple weapon using 9mm ammunition. Cheap, effective and very light-weight. <br>' +
          '<div class="tex8px"><br></div> <strong>Improvised construction:</strong>' +
          ' any combatant equipped with a PIPE GUN has a 25% risk of receiving a -5 attack chance penalty (per turn). </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.seestuff !== true) {
          text(' ');
          if (s.cash >= 350) {
            html('<center><strong>PRICE:</strong> $350</center>');
          } else {
            html('<center><strong>Insufficient funds ($350)</strong></center>');
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 31;
            });
          });
          if (s.cash >= 350) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 350));
                  s.event = 31;
                  s.cash -= 350 * t.raanaQty;
                  s.ownprifle += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 31;
                  s.cash -= 350;
                  s.ownprifle += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 31;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +25/+15 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> Yes<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Recoil:</strong> Low ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= 350) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / 350));
                    s.event = 31;
                    s.cash -= 350 * t.raanaQty;
                    s.ownprifle += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 31;
                    s.cash -= 350;
                    s.ownprifle += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 32) {
    t.price = 2900;
    if (s.diff >= 3) {
      t.price += 200;
    }
    if (s.wopos === 132) {
      t.price += 1000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A .50 caliber rifle used by republic snipers and wealthy big-game hunters.</em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 32;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 32;
                  s.cash -= t.price * t.raanaQty;
                  s.own50c += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.a50 += 10 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 32;
                  s.cash -= t.price;
                  s.own50c += 1;
                  s.removebutt = true;
                  s.a50 += 10;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 32;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +45/30 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> Yes<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Recoil:</strong> High ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 32;
                    s.cash -= t.price * t.raanaQty;
                    s.own50c += 1 * t.raanaQty;
                    s.removebutt = true;
                    s.a50 += 10 * t.raanaQty;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 32;
                    s.cash -= t.price;
                    s.own50c += 1;
                    s.removebutt = true;
                    s.a50 += 10;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 33) {
    t.price = 9000;
    if (s.diff >= 3) {
      t.price += 2000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A 320 year old state-of-the-art energy weapon from Earth. Fires burning chunks of energy that incapacitates most unarmored enemies with one shot. <strong>' +
          'Not for public use!</strong> Purchasing this weapon reduces your Influence with <strong>' +
          '300 points</strong> unless you have a soldier\'s background ("Embraced it").</em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 33;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 33;
                s.cash -= t.price;
                s.ownplasma += 1;
                s.removebutt = true;
                s.credit -= 300;
                s.aenergy += 3;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Item added to inventory!</em></strong></center><br><br>');
          if (s.background === 21) {
            s.credit += 300;
          }
          html('<p class="ulvendorown">Purchase</p>');
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 33;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +60 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> No<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Recoil:</strong> None ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                link('Purchase', s.passa, () => {
                  s.event = 33;
                  s.cash -= t.price;
                  s.ownplasma += 1;
                  s.removebutt = true;
                  s.credit -= 300;
                  s.aenergy += 3;
                });
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 34) {
    t.price = 1900;
    if (s.diff >= 3) {
      t.price += 200;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "A Westside-made assault rifle chambered in the heavier 7.62 instead of the more typical 5.56 to account for Raana's dangerous fauna. Produced from vintage schematics. Used primarily by elite soldiers and wealthy adventurers.</em>" +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 34;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 34;
                  s.cash -= t.price * t.raanaQty;
                  s.ownautorifle += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.a556 += 10 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 34;
                  s.cash -= t.price;
                  s.ownautorifle += 1;
                  s.removebutt = true;
                  s.a556 += 10;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 34;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +38 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> Yes<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Recoil:</strong> High ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 34;
                    s.cash -= t.price * t.raanaQty;
                    s.ownautorifle += 1 * t.raanaQty;
                    s.removebutt = true;
                    s.a556 += 10 * t.raanaQty;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 34;
                    s.cash -= t.price;
                    s.ownautorifle += 1;
                    s.removebutt = true;
                    s.a556 += 10;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 35) {
    t.price = 400;
    if (s.diff >= 3) {
      t.price += 100;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A pristine shortblade, measuring roughly 65 cm in length, forged by the former Master Smiths of Raikan.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 35;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 35;
                  s.cash -= t.price * t.raanaQty;
                  s.ownwaki += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 35;
                  s.cash -= t.price;
                  s.ownwaki += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 35;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +12 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> No<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Speed:</strong> Fast ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 35;
                    s.cash -= t.price * t.raanaQty;
                    s.ownwaki += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 35;
                    s.cash -= t.price;
                    s.ownwaki += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 36) {
    t.price = 100;
    if (s.diff >= 3) {
      t.price += 50;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "An effective warrior's weapon, perferred for its long range and simple build. <br><br><strong>" +
          'Special ability:</strong> Reach (+2).</em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 36;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 36;
                  s.cash -= t.price * t.raanaQty;
                  s.ownspear += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 36;
                  s.cash -= t.price;
                  s.ownspear += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 36;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +11 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> Yes<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Speed:</strong> Medium ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 36;
                    s.cash -= t.price * t.raanaQty;
                    s.ownspear += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 36;
                    s.cash -= t.price;
                    s.ownspear += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 37) {
    t.event = s.event;
    t.price = 650;
    if (s.diff >= 3) {
      t.price += 50;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>A pump-action 12-gauge shotgun rifle. Very effective in <strong><em>' +
          'close combat</em></strong> - damage decreased when fired from the </em>distant<em> position. <br>' +
          '<br> <strong>Spread effect:</strong> +25 chance bonus. </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = t.event;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = t.event;
                  s.cash -= t.price * t.raanaQty;
                  s.ownshotgun += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.a12g += 5 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = t.event;
                  s.cash -= t.price;
                  s.ownshotgun += 1;
                  s.removebutt = true;
                  s.a12g += 5;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = t.event;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +12/+26 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> No<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Recoil:</strong> High ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = t.event;
                    s.cash -= t.price * t.raanaQty;
                    s.ownshotgun += 1 * t.raanaQty;
                    s.removebutt = true;
                    s.a12g += 5 * t.raanaQty;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = t.event;
                    s.cash -= t.price;
                    s.ownshotgun += 1;
                    s.removebutt = true;
                    s.a12g += 5;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 38) {
    t.event = s.event;
    t.price = 750;
    if (s.worldstart >= 1) {
      t.price += 150;
    }
    if (s.diff >= 3) {
      t.price += 50;
    }
    if (s.faction.ikaanos.control <= 9) {
      t.price += 50;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A modified version of the Remington Model 700 rifle using .30-06 ammunition. Higher damage output and better accuracy when fired from the distant combat position. Adds a bonus to all hunting sessions in the outskirts.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = t.event;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = t.event;
                  s.cash -= t.price * t.raanaQty;
                  s.ownrifle += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.a306 += 5 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = t.event;
                  s.cash -= t.price;
                  s.ownrifle += 1;
                  s.removebutt = true;
                  s.a306 += 5;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = t.event;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +30/+20 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> Yes<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Recoil:</strong> Medium ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = t.event;
                    s.cash -= t.price * t.raanaQty;
                    s.ownrifle += 1 * t.raanaQty;
                    s.removebutt = true;
                    s.a306 += 5 * t.raanaQty;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = t.event;
                    s.cash -= t.price;
                    s.ownrifle += 1;
                    s.removebutt = true;
                    s.a306 += 5;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 39) {
    t.price = 5500;
    if (s.diff >= 3) {
      t.price += 2000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A high-end military rifle that fires ferromagnetic projectiles with tremendous speed. Pierces through armor and causes devastating injuries.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 39;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 39;
                  s.cash -= t.price * t.raanaQty;
                  s.owncoil += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.acoil += 3 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 39;
                  s.cash -= t.price;
                  s.owncoil += 1;
                  s.removebutt = true;
                  s.acoil += 3;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 39;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +45 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> Yes<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Recoil:</strong> High ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 39;
                    s.cash -= t.price * t.raanaQty;
                    s.owncoil += 1 * t.raanaQty;
                    s.removebutt = true;
                    s.acoil += 3 * t.raanaQty;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 39;
                    s.cash -= t.price;
                    s.owncoil += 1;
                    s.removebutt = true;
                    s.acoil += 3;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 50) {
    t.price = 2595;
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 400;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 200;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 100;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 100;
    }
    el('div', { class: 'row' }, () => {
      html('<div class="vendorinfonew"> <em>A batch of 100 textiles. For crafting purposes.</em> </div>');
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.textile += 100 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 50;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.textile += 100;
                  s.removebutt = true;
                  s.event = 50;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Items added!</em></strong></center><br><br><p class="ulvendorown">Purchase</p>');
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 50;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 51) {
    t.price = 595;
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 100;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 100;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 50;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 30;
    }
    el('div', { class: 'row' }, () => {
      html('<div class="vendorinfonew"> <em>A batch of 150 cloth. For crafting or refinement.</em> </div>');
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.cloth += 150 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 51;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.cloth += 150;
                  s.removebutt = true;
                  s.event = 51;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Items added!</em></strong></center><br><br><p class="ulvendorown">Purchase</p>');
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 51;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 52) {
    t.price = 220;
    if (s.faction.ikaanos.control <= 4) {
      t.price += 10;
    }
    if (s.faction.ikaanos.control <= 9) {
      t.price += 5;
    }
    if (s.goldprice >= -100) {
      t.price += s.goldprice;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'One 24-carat gold ingot. Used for crafting or as an investment during difficult times.</em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.gold += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 52;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.gold += 1;
                  s.removebutt = true;
                  s.event = 52;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Item added!</em></strong></center><br><br><p class="ulvendorown">Purchase</p>');
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 52;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 53) {
    t.price = 75000;
    t.credcost = 5000;
    if (s.diff >= 3) {
      t.price += 25000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' A 23rd-century laptop, cased in DuraSteel, sporting 8TB RAM, a dedicated GPU (Altrox 4900xt) and a 512-core Untel i64 (10.2GHz). <br>' +
          '<br> <strong>Provides a +30 hacking modification.</strong> </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<br>');
          if (s.cash >= t.price && s.credit >= t.credcost) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                  s.cash -= t.price * t.raanaQty;
                  s.ownhandcomp3 += 1 * t.raanaQty;
                  s.credit -= t.credcost * t.raanaQty;
                  s.removebutt = true;
                  s.event = 53;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownhandcomp3 += 1;
                  s.credit -= t.credcost;
                  s.removebutt = true;
                  s.event = 53;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to Inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            s.event = 53;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 90) {
    t.price = 2500;
    if (s.aimstore[9] >= 7) {
      text(' ');
      t.okcap = true;
      text(' ');
    }
    if (s.wopos === 72) {
      text(' ');
      if (t.aimaff >= 10) {
        t.price -= 100;
      }
      text(' ');
      if (t.craftlevel >= 2) {
        t.price -= 100;
      }
      text(' ');
      if (t.merclevel >= 2) {
        t.price -= 100;
      }
      text(' ');
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 1000;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 500;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 50;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 150;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'Two large cases of 9mm ammunition (1,000 rounds). Recently manufactured at Westside Assembly plant. Not made from scrap or NOS. </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price && t.okcap === true) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.price;
                s.a9mm += 1000;
                s.removebutt = true;
                s.event = 90;
                s.aimstore[9] = 0;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 90;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 91) {
    t.price = 4500;
    if (s.aimstore[10] >= 7) {
      text(' ');
      t.okcap = true;
      text(' ');
    }
    if (s.wopos === 72) {
      text(' ');
      if (t.aimaff >= 10) {
        t.price -= 100;
      }
      text(' ');
      if (t.aimaff >= 30) {
        t.price -= 100;
      }
      text(' ');
      if (t.craftlevel >= 2) {
        t.price -= 100;
      }
      text(' ');
      if (t.merclevel >= 2) {
        t.price -= 100;
      }
      text(' ');
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 2000;
    }
    if (s.faction.ikaanos.prosp <= 14 && s.faction.ikaanos.prosp >= 5) {
      t.price += 1200;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 300;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 600;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'Two large cases of 30-06 ammunition (1,000 rounds). Recently manufactured at Westside Assembly plant. Not made from scrap or NOS. </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              show(t.price, '_price');
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                show(t.price, '_price');
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price && t.okcap === true) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.price;
                s.a306 += 1000;
                s.removebutt = true;
                s.event = 91;
                s.aimstore[10] = 0;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Items added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 91;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 92) {
    if (s.maiprice === 3) {
      text(' ');
      t.price = 6000;
      text(' ');
      t.infcost = 3000;
      text(' ');
    }
    if (s.maiprice === 4) {
      text(' ');
      t.price = 20000;
      text(' ');
      t.infcost = 300;
      text(' ');
    }
    if (s.faction.ikaanos.control <= 24) {
      t.price -= 2000;
    }
    if (s.faction.moon.standing >= 20) {
      t.price -= 2000;
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        el('em', {}, () => {
          html('400 Ikoria seeds. <br><br><strong>Note!</strong> Purchasing this batch will cost you ');
          print(setup.formatNumber(t.infcost));
          text(' Influence points! ');
        });
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price && s.credit >= t.infcost) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price && s.credit >= t.infcost) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.price;
                s.ownikoria = 1;
                s.credit -= t.infcost;
                s.removebutt = true;
                s.event = 92;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Items added!</em></strong></center><br><br><p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text(' ');
  if (s.event === 93) {
    if (s.maiprice === 3) {
      text(' ');
      t.price = 12000;
      text(' ');
      t.infcost = 2000;
      text(' ');
    }
    if (s.maiprice === 4) {
      text(' ');
      t.price = 25000;
      text(' ');
      t.infcost = 300;
      text(' ');
    }
    if (s.faction.ikaanos.control <= 24) {
      t.price -= 2000;
    }
    if (s.faction.moon.standing >= 20) {
      t.price -= 2000;
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        el('em', {}, () => {
          html(
            'Five complete spore prints of the rare danugah mushroom. <br><br><strong>Note!</strong>' +
              ' Purchasing this batch will cost you ',
          );
          print(setup.formatNumber(t.infcost));
          text(' Influence points! ');
        });
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price && s.credit >= t.infcost) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price && s.credit >= t.infcost) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.price;
                s.owndanugah = 1;
                s.credit -= t.infcost;
                s.removebutt = true;
                s.event = 93;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Items added!</em></strong></center><br><br><p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text(' ');
  if (s.event === 94) {
    if (s.maiprice === 3) {
      text(' ');
      t.price = 3000;
      text(' ');
      t.infcost = 1000;
      text(' ');
    }
    if (s.maiprice === 4) {
      text(' ');
      t.price = 6000;
      text(' ');
      t.infcost = 200;
      text(' ');
    }
    if (s.faction.ikaanos.control <= 24) {
      t.price -= 200;
    }
    if (s.faction.moon.standing >= 20) {
      t.price -= 200;
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        el('em', {}, () => {
          html('400 Letric seeds. <br><br><strong>Note!</strong> Purchasing this batch will cost you ');
          print(setup.formatNumber(t.infcost));
          text(' Influence points! ');
        });
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price && s.credit >= t.infcost) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price && s.credit >= t.infcost) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.price;
                s.ownletric = 1;
                s.credit -= t.infcost;
                s.removebutt = true;
                s.event = 94;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Items added!</em></strong></center><br><br><p class="ulvendorown">Purchase</p>');
        }
      });
    });
    s.removebutt = false;
  }
  text(' ');
  if (s.event === 100) {
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A unique experimental version of the D.M.T. Health implant. This installment adds a nanite-woven durasteel layer to crucial joint nodes throughout the body.  <br>' +
          '<br><strong>Maximum Health increased by +50.</strong></em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.action15 === false) {
          text(' ');
          if (s.cash >= 1200000) {
            html('<center><strong>PRICE:</strong> $1,200,000</center>');
          } else {
            html('<center><strong>Insufficient funds ($1,200,000)</strong></center>');
          }
          html('<br><br>');
          if (s.cash >= 1200000 && s.plimp[1] === 2) {
            el('div', { class: 'ulvendor' }, () => {
              link('Install', s.passa, () => {
                s.event = 100;
                s.cash -= 1200000;
                s.plimp[1] = 3;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Install</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
              'Install</p>',
          );
        }
      });
    });
  }
  text(' ');
  if (s.event === 101) {
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "This implant adds brushless, piston-driven nanite-reinforced micro engines to the joints, using the body's natural heat and fat reserves as fuel. Provides +20 damage to all <strong>" +
          'Power strikes</strong>' +
          ' in melee combat but the extreme eruption of kinetic force also costs 3 Health points per attack. </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.action15 === false) {
          text(' ');
          if (s.cash >= 8000000) {
            html('<center><strong>PRICE:</strong> $8,000,000</center>');
          } else {
            html('<center><strong>Insufficient funds ($8,000,000)</strong></center>');
          }
          html('<br><br>');
          if (s.cash >= 8000000 && s.s3 === undefined) {
            el('div', { class: 'ulvendor' }, () => {
              link('Install', s.passa, () => {
                s.event = 101;
                s.cash -= 8000000;
                s.s3 = 1;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Install</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Implant installed!</em></strong></center><br><br><p class="ulvendorown">' +
              'Install</p>',
          );
        }
      });
    });
  }
  text(' ');
  if (s.event === 110 || s.event === 111) {
    text(' ');
    t.price = 500000;
    text(' ');
    t.credcost = 12000;
    text(' ');
    if (s.remhulc >= 32) {
      t.price -= 50000;
    }
    text(' ');
    if (s.remhulc >= 25) {
      t.price -= 50000;
    }
    text(' ');
    if (s.remhulc <= 20) {
      t.price += 50000;
    }
    text(' ');
    if (s.remhulc <= 15) {
      t.price += 50000;
    }
    text(' ');
    if (s.remhulc <= 10) {
      t.price += 150000;
    }
    text(' ');
    if (s.remhulc <= 5) {
      t.price += 250000;
    }
    text(' ');
    if (s.remhulc <= 1) {
      t.price += 1000000;
    }
    text(' ');
    if (s.remhulc <= 0) {
      t.price += 50000000;
      t.credcost += 13000;
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.control <= 19) {
      t.price += 100000;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 90) {
      t.price -= 100000;
    }
    text(' ');
  }
  text(' ');
  if (s.event === 110) {
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A pre-severance utility armor constructed for extremely hazardous environments on arid planets. Weighs roughly 1,200 lbs. but uses energy cells to power arms and legs.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.ownhulc !== true && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 110;
            });
          });
          if (s.cash >= t.price && s.credit >= t.credcost && s.remhulc >= 1) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 110;
                s.cash -= t.price;
                s.ownhulc = true;
                s.hulcsoak = 50;
                s.removebutt = true;
                s.credit -= t.credcost;
                s.remhulc -= 1;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 50 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -25 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            html('<br><br>');
            if (s.cash >= t.price && s.credit >= t.credcost && s.remhulc >= 1) {
              el('div', { class: 'ulvendor' }, () => {
                link('Purchase', s.passa, () => {
                  s.event = 110;
                  s.cash -= t.price;
                  s.ownhulc = true;
                  s.hulcsoak = 50;
                  s.removebutt = true;
                  s.credit -= t.credcost;
                  s.remhulc -= 1;
                });
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
        text(' ');
        if (s.ownhulc === true && s.removebutt === true) {
          html(
            '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        text(' ');
        if (s.ownhulc === true && s.removebutt === false) {
          html(
            '<center><strong><em>You already own this armor!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
        }
      });
    });
  }
  text(' ');
  if (s.event === 111) {
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A pre-severance utility armor constructed for extremely hazardous environments on arid planets. Weighs roughly 1,200 lbs. but uses energy cells to power arms and legs. <br>' +
          "<br><strong>For NPC's only!</strong></em> </div>",
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seestuff !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 111;
            });
          });
          if (s.cash >= t.price && s.credit >= t.credcost && s.remhulc >= 1) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.remhulc / 1));
                  s.event = 111;
                  s.cash -= t.price * t.raanaQty;
                  s.ownslhulc += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.credit -= t.credcost * t.raanaQty;
                  s.remhulc -= 1 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 111;
                  s.cash -= t.price;
                  s.ownslhulc += 1;
                  s.removebutt = true;
                  s.credit -= t.credcost;
                  s.remhulc -= 1;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 50 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -25 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            html('<br><br>');
            if (s.cash >= t.price && s.credit >= t.credcost && s.remhulc >= 1) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.remhulc / 1));
                    s.event = 111;
                    s.cash -= t.price * t.raanaQty;
                    s.ownslhulc += 1 * t.raanaQty;
                    s.removebutt = true;
                    s.credit -= t.credcost * t.raanaQty;
                    s.remhulc -= 1 * t.raanaQty;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 111;
                    s.cash -= t.price;
                    s.ownslhulc += 1;
                    s.removebutt = true;
                    s.credit -= t.credcost;
                    s.remhulc -= 1;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 111;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 112) {
    t.price = 7000;
    t.credcost = 1000;
    if (s.diff >= 3) {
      t.price += 3000;
    }
    if (s.days >= 300) {
      t.price += 3000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "A military-class grenade launcher that's strictly forbidden to use unless you're a republic soldier or a government-appointed field agent. <br>" +
          ' <strong>*AoE damage effect.</strong>' +
          ' Damage is randomly dispersed between the target and his closest comrades. </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seestuff !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 112;
            });
          });
          if (s.cash >= t.price && s.credit >= t.credcost) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                  s.event = 112;
                  s.cash -= t.price * t.raanaQty;
                  s.owngl += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.credit -= t.credcost * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 112;
                  s.cash -= t.price;
                  s.owngl += 1;
                  s.removebutt = true;
                  s.credit -= t.credcost;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> 62* pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> Kinetic*<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Recoil:</strong> Low ');
            });
          });
          timed('1s', () => {
            html('<br><br>');
            if (s.cash >= t.price && s.credit >= t.credcost) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                    s.event = 112;
                    s.cash -= t.price * t.raanaQty;
                    s.owngl += 1 * t.raanaQty;
                    s.removebutt = true;
                    s.credit -= t.credcost * t.raanaQty;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 112;
                    s.cash -= t.price;
                    s.owngl += 1;
                    s.removebutt = true;
                    s.credit -= t.credcost;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Weapon added to inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 112;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 113) {
    t.price = 10000;
    t.credcost = 2000;
    if (s.diff >= 3) {
      t.price += 3000;
    }
    if (s.days >= 300) {
      t.price += 3000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A 320 year old state-of-the-art energy weapon from Earth. Fires burning chunks of energy that incinerates most unarmored enemies with one shot. Uses Energy cells as ammunition.  </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seestuff !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 113;
            });
          });
          if (s.cash >= t.price && s.credit >= t.credcost) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                  s.event = 113;
                  s.cash -= t.price * t.raanaQty;
                  s.ownplasma += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.credit -= t.credcost * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 113;
                  s.cash -= t.price;
                  s.ownplasma += 1;
                  s.removebutt = true;
                  s.credit -= t.credcost;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> 60 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> No<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Recoil:</strong> None ');
            });
          });
          timed('1s', () => {
            html('<br><br>');
            if (s.cash >= t.price && s.credit >= t.credcost) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                    s.event = 113;
                    s.cash -= t.price * t.raanaQty;
                    s.ownplasma += 1 * t.raanaQty;
                    s.removebutt = true;
                    s.credit -= t.credcost * t.raanaQty;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 113;
                    s.cash -= t.price;
                    s.ownplasma += 1;
                    s.removebutt = true;
                    s.credit -= t.credcost;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Weapon added to inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 113;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 120) {
    t.price = 7000;
    t.credcost = 1200;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 2000;
    }
    if (s.faction.ikaanos.corruption >= 75) {
      t.price += 2000;
    }
    if (s.faction.ikaanos.corruption <= 24) {
      t.credcost += 200;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'NeuraClean™ was a pre-severance psychiatric drug developed to permanently cure schizophrenia and severe bipolar disorders. The aid was banned in 2280 as its effects were broader than expected. If ingested, NeuraClean immediately removes all non-physical Traits.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price && s.credit >= t.credcost) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                  s.cash -= t.price * t.raanaQty;
                  s.ownneura += 1 * t.raanaQty;
                  s.credit -= t.credcost * t.raanaQty;
                  s.removebutt = true;
                  s.event = 120;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownneura += 1;
                  s.credit -= t.credcost;
                  s.removebutt = true;
                  s.event = 120;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to Inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            s.event = 120;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 121) {
    t.price = 30000;
    t.credcost = 6000;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 2000;
    }
    if (s.faction.ikaanos.corruption >= 75) {
      t.price += 2000;
    }
    if (s.faction.ikaanos.corruption <= 24) {
      t.credcost += 2000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          " The banned Mindmancer formulae will permanently change the object's cognitive abilities, personality and intellect. He or she turns into something that resembles a will-less drone. <br>" +
          ' <strong>Willpower and Intelligence:</strong> -70 points.<br> <strong>Knowledge skills:</strong>' +
          ' -70 points (minimum 5). </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price && s.credit >= t.credcost) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                  s.cash -= t.price * t.raanaQty;
                  s.ownbreaker += 1 * t.raanaQty;
                  s.credit -= t.credcost * t.raanaQty;
                  s.removebutt = true;
                  s.event = 121;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownbreaker += 1;
                  s.credit -= t.credcost;
                  s.removebutt = true;
                  s.event = 121;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to Inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            s.event = 121;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 122) {
    t.price = 3000000;
    t.credcost = 120000;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 200000;
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        el('em', {}, () => {
          text(
            ' About a dozen of these cylinders were salvaged from the inactive Celassi stargate right after The Severance. They are believed to be some form of battery or power generator - obviously from a very advanced alien civilization. ',
          );
          if (s.maxcyl >= 1) {
            text('The Transit Department currently has ');
            show(s.maxcyl, '$maxcyl');
            text(' cylinders.');
          } else {
            html('<br><strong>Currently out of stock!</strong>');
          }
          text(' ');
        });
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price && s.credit >= t.credcost && s.maxcyl >= 1) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.maxcyl / 1));
                  s.cash -= t.price * t.raanaQty;
                  s.owngateart += 1 * t.raanaQty;
                  s.credit -= t.credcost * t.raanaQty;
                  s.removebutt = true;
                  s.event = 122;
                  s.maxcyl -= 1 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.owngateart += 1;
                  s.credit -= t.credcost;
                  s.removebutt = true;
                  s.event = 122;
                  s.maxcyl -= 1;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to Inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            s.event = 122;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 123) {
    t.price = 500;
    t.credcost = 1500;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 300;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' "The Haze pill" - scientifically known as N,N-Dimethylpropionhydaride, is a banned substance that was used as an alternative to prison in the late 21st century. One pill decreases the object\'s WILLPOWER and Happiness with two points each.  </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price && s.credit >= t.credcost) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                  s.cash -= t.price * t.raanaQty;
                  s.ownhaze += 1 * t.raanaQty;
                  s.credit -= t.credcost * t.raanaQty;
                  s.removebutt = true;
                  s.event = 123;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownhaze += 1;
                  s.credit -= t.credcost;
                  s.removebutt = true;
                  s.event = 123;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to Inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            s.event = 123;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 124) {
    if (s.remhulcparts === undefined) {
      s.remhulcparts = 30;
    }
    t.price = 22000;
    t.credcost = 1500;
    if (s.remhulcparts <= 25) {
      t.price += 4000;
    }
    if (s.remhulcparts <= 20) {
      t.price += 6000;
    }
    if (s.remhulcparts <= 15) {
      t.price += 6000;
    }
    if (s.remhulcparts <= 10) {
      t.price += 4000;
    }
    if (s.remhulcparts <= 5) {
      t.price += 10000;
      t.credcost += 1500;
    }
    if (s.remhulcparts <= 1) {
      t.price += 70000;
      t.credcost += 1500;
    }
    if (s.faction.ikaanos.control <= 24) {
      t.price += 300;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' This armor part comes from scrapped or recovered H.U.L.C. utility sets - mainly the deadly Haalu incident.  </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price && s.credit >= t.credcost) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.remhulcparts / 1));
                  s.cash -= t.price * t.raanaQty;
                  s.ownhulcparts += 1 * t.raanaQty;
                  s.credit -= t.credcost * t.raanaQty;
                  s.removebutt = true;
                  s.event = 124;
                  s.remhulcparts -= 1 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownhulcparts += 1;
                  s.credit -= t.credcost;
                  s.removebutt = true;
                  s.event = 124;
                  s.remhulcparts -= 1;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to Inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            s.event = 124;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 140) {
    t.price = 2800;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 1000;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 1000;
    }
    if (s.diff >= 3) {
      t.price += 1000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "A heavy armor manufactured at Westside Assembly Plant. Consists of kevlar plates and reinforced steel. Takes a heavy toll on the wearer's <strong>" +
          'DEXTERITY</strong>.</em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.owncombat === false && s.seeall !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 140;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 140;
                s.cash -= t.price;
                s.owncombat = true;
                s.combatsoak = 21;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 21 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -30 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                link('Purchase', s.passa, () => {
                  s.event = 140;
                  s.cash -= t.price;
                  s.owncombat = true;
                  s.combatsoak = 21;
                  s.removebutt = true;
                });
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.owncombat === true && s.removebutt === true) {
          html(
            '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        text(' ');
        if (s.owncombat === true && s.removebutt === false) {
          html(
            '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
        }
      });
    });
  }
  text(' ');
  if (s.event === 141) {
    t.price = 900;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 100;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 100;
    }
    if (s.diff >= 3) {
      t.price += 100;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A leather armor reinforced with steel plates. Offers good protection for relatively little money.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.ownhleather === false && s.seeall !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 141;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 141;
                s.cash -= t.price;
                s.ownhleather = true;
                s.hleathersoak = 14;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 14 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -15 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                link('Purchase', s.passa, () => {
                  s.event = 141;
                  s.cash -= t.price;
                  s.ownhleather = true;
                  s.hleathersoak = 14;
                  s.removebutt = true;
                });
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.ownhleather === true && s.removebutt === true) {
          html(
            '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        text(' ');
        if (s.ownhleather === true && s.removebutt === false) {
          html(
            '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
        }
      });
    });
  }
  text(' ');
  if (s.event === 142) {
    t.price = 400;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 100;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 100;
    }
    if (s.diff >= 3) {
      t.price += 100;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "A common adventurer's armor that offers enough protection to deflect most low-tier melee weapons and substantially limit damage from small arms fire.</em>" +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.ownleather === false && s.seeall !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 142;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 142;
                s.cash -= t.price;
                s.ownleather = true;
                s.leathersoak = 10;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 10 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -10 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                link('Purchase', s.passa, () => {
                  s.event = 142;
                  s.cash -= t.price;
                  s.ownleather = true;
                  s.leathersoak = 10;
                  s.removebutt = true;
                });
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.ownleather === true && s.removebutt === true) {
          html(
            '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        text(' ');
        if (s.ownleather === true && s.removebutt === false) {
          html(
            '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
        }
      });
    });
  }
  text(' ');
  if (s.event === 143) {
    t.price = 200;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 50;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 50;
    }
    if (s.diff >= 3) {
      t.price += 50;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'Light-weight armor consisting of pockets stuffed with fiber cloth. Offers decent protection for very little money - with a negligible encumbrance.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.ownpadded === false && s.seeall !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 143;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 143;
                s.cash -= t.price;
                s.ownpadded = true;
                s.paddedsoak = 5;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 5 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -2 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                link('Purchase', s.passa, () => {
                  s.event = 143;
                  s.cash -= t.price;
                  s.ownpadded = true;
                  s.paddedsoak = 5;
                  s.removebutt = true;
                });
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.ownpadded === true && s.removebutt === true) {
          html(
            '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        text(' ');
        if (s.ownpadded === true && s.removebutt === false) {
          html(
            '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
        }
      });
    });
  }
  text(' ');
  if (s.event === 144) {
    t.price = 5000;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 1200;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 1200;
    }
    if (s.diff >= 3) {
      t.price += 1200;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' An ultra-light weave armor strengthened by the legendary ActiveNanite formulae. Expensive to repair but deteriorates slower than other armors. </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.ownweave === false && s.seeall !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 144;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 144;
                s.cash -= t.price;
                s.ownweave = true;
                s.weavesoak = 23;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 23 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -3 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                link('Purchase', s.passa, () => {
                  s.event = 144;
                  s.cash -= t.price;
                  s.ownweave = true;
                  s.weavesoak = 23;
                  s.removebutt = true;
                });
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.ownweave === true && s.removebutt === true) {
          html(
            '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        text(' ');
        if (s.ownweave === true && s.removebutt === false) {
          html(
            '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
        }
      });
    });
  }
  text(' ');
  if (s.event === 145) {
    t.price = 12000;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 1500;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 1500;
    }
    if (s.diff >= 3) {
      t.price += 1500;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' A heavy combat armor made from solid DuraSteel plates. Transforms your follower into a tank - but also a sitting duck for melee fighers due to its large DEX penalty. </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.ownduraplate === false && s.seeall !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 145;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 145;
                s.cash -= t.price;
                s.ownduraplate = true;
                s.durasoak = 35;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 35 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -36 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                link('Purchase', s.passa, () => {
                  s.event = 145;
                  s.cash -= t.price;
                  s.ownduraplate = true;
                  s.durasoak = 35;
                  s.removebutt = true;
                });
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.ownduraplate === true && s.removebutt === true) {
          html(
            '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        text(' ');
        if (s.ownduraplate === true && s.removebutt === false) {
          html(
            '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
        }
      });
    });
  }
  text(' ');
  if (s.event === 152) {
    t.price = 400;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 100;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 100;
    }
    if (s.diff >= 3) {
      t.price += 100;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "A common adventurer's armor that offers enough protection to deflect most low-tier melee weapons and substantially limit damage from small arms fire.</em>" +
          ' <br><br> <strong>For NPCs only!</strong> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seeall !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 152;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 152;
                  s.cash -= t.price * t.raanaQty;
                  s.ownslleather += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 152;
                  s.cash -= t.price;
                  s.ownslleather += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 10 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -10 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 152;
                    s.cash -= t.price * t.raanaQty;
                    s.ownslleather += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 152;
                    s.cash -= t.price;
                    s.ownslleather += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Armor added to inventory!</em></strong></center><br><br>');
          timed('0.2s', () => {
            text(' ');
            s.event = 152;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          html('<p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text(' ');
  if (s.event === 151) {
    t.price = 900;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 100;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 100;
    }
    if (s.diff >= 3) {
      t.price += 100;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A leather armor reinforced with steel plates. Offers good protection for relatively little money. <br>' +
          '<br> <strong>For NPCs only!</strong> </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seeall !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 151;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 151;
                  s.cash -= t.price * t.raanaQty;
                  s.ownslhleather += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 151;
                  s.cash -= t.price;
                  s.ownslhleather += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 14 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -15 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 151;
                    s.cash -= t.price * t.raanaQty;
                    s.ownslhleather += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 151;
                    s.cash -= t.price;
                    s.ownslhleather += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Armor added to inventory!</em></strong></center><br><br>');
          timed('0.2s', () => {
            text(' ');
            s.event = 151;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          html('<p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text(' ');
  if (s.event === 150) {
    t.price = 2800;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 1000;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 1000;
    }
    if (s.diff >= 3) {
      t.price += 1000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A heavy armor manufactured at Westside Assembly Plant. Consists of kevlar plates and reinforced steel. <br>' +
          '<br> <strong>For NPCs only!</strong> </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seeall !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 150;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 150;
                  s.cash -= t.price * t.raanaQty;
                  s.ownslcombat += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 150;
                  s.cash -= t.price;
                  s.ownslcombat += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 21 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -30 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 150;
                    s.cash -= t.price * t.raanaQty;
                    s.ownslcombat += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 150;
                    s.cash -= t.price;
                    s.ownslcombat += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Armor added to inventory!</em></strong></center><br><br>');
          timed('0.2s', () => {
            text(' ');
            s.event = 150;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          html('<p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text(' ');
  if (s.event === 153) {
    t.price = 200;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 50;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 50;
    }
    if (s.diff >= 3) {
      t.price += 50;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'Light-weight armor consisting of pockets stuffed with fiber cloth. Offers decent protection for very little money - with a negligible encumbrance. <br>' +
          '<br> <strong>For NPCs only!</strong> </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seeall !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 153;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 153;
                  s.cash -= t.price * t.raanaQty;
                  s.ownslpadded += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 153;
                  s.cash -= t.price;
                  s.ownslpadded += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 5 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -2 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 153;
                    s.cash -= t.price * t.raanaQty;
                    s.ownslpadded += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 153;
                    s.cash -= t.price;
                    s.ownslpadded += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Armor added to inventory!</em></strong></center><br><br>');
          timed('0.2s', () => {
            text(' ');
            s.event = 153;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          html('<p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text(' ');
  if (s.event === 154) {
    t.price = 5000;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 1200;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 1200;
    }
    if (s.diff >= 3) {
      t.price += 1200;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'An ultra-light weave armor strengthened by the legendary ActiveNanite formulae. Expensive to repair but deteriorates slower than other armors. <br>' +
          '<br> <strong>For NPCs only!</strong> </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seeall !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 154;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 154;
                  s.cash -= t.price * t.raanaQty;
                  s.ownslweave += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 154;
                  s.cash -= t.price;
                  s.ownslweave += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 23 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -3 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 154;
                    s.cash -= t.price * t.raanaQty;
                    s.ownslweave += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 154;
                    s.cash -= t.price;
                    s.ownslweave += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Armor added to inventory!</em></strong></center><br><br>');
          timed('0.2s', () => {
            text(' ');
            s.event = 154;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          html('<p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text(' ');
  if (s.event === 155) {
    t.price = 12000;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 2000;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 2000;
    }
    if (s.diff >= 3) {
      t.price += 2000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' A heavy combat armor made from solid DuraSteel plates. Transforms your follower into a tank - but also a sitting duck for melee fighers due to its large DEX penalty. <br>' +
          '<br> <strong>For NPCs only!</strong> </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seeall !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 155;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 155;
                  s.cash -= t.price * t.raanaQty;
                  s.ownslduraplate += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 155;
                  s.cash -= t.price;
                  s.ownslduraplate += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 35 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -36 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 155;
                    s.cash -= t.price * t.raanaQty;
                    s.ownslduraplate += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 155;
                    s.cash -= t.price;
                    s.ownslduraplate += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Armor added to inventory!</em></strong></center><br><br>');
          timed('0.2s', () => {
            text(' ');
            s.event = 155;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          html('<p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text(' ');
  if (s.event === 156) {
    t.price = 22000;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 2000;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 2000;
    }
    if (s.diff >= 3) {
      t.price += 2000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          " An ultra-light high-tech stealth armor originally manufactured on Earth. Features camouflaging abilities that'll make your enemies choose non-stealth armor carriers first. <br>" +
          '<br> <strong>For NPCs only!</strong> </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seeall !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 156;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 156;
                  s.cash -= t.price * t.raanaQty;
                  s.ownslstealth += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 156;
                  s.cash -= t.price;
                  s.ownslstealth += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 17 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> None<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 156;
                    s.cash -= t.price * t.raanaQty;
                    s.ownslstealth += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 156;
                    s.cash -= t.price;
                    s.ownslstealth += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Armor added to inventory!</em></strong></center><br><br>');
          timed('0.2s', () => {
            text(' ');
            s.event = 156;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          html('<p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text('  ');
  if (s.event === 165) {
    t.event = s.event;
    t.price = 120;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 60;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>A comfortable armchair suited for luxury suites or libraries.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.owngchair += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.owngchair += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Furniture item added!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 166) {
    t.event = s.event;
    t.price = 150;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 70;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'The "Red Church" is a classic sofa made from cheap but sturdy materials. Very popular in lower middle class homes.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownsofa1 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownsofa1 += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Furniture item added!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 167) {
    t.event = s.event;
    t.price = 1500;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 5000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A comfortable leather-clad sofa. While the price makes this furniture reserved for the upper-classes, investing in a piece like this will bring much opulence and happiness to a household.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownsofa2 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownsofa2 += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Furniture item added!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 168) {
    t.event = s.event;
    t.price = 2500;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 700;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A bookshelf filled with interesting literature - spanning from the kiosk-turning adventures of Holsey Grammar to more classic works such as the pre-severance "Adventurer\'s Lexicon".</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownshelf += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownshelf += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Furniture item added!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 169) {
    t.event = s.event;
    t.price = 300;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 40;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>A simple bed without decorations. Surprisingly comfortable.</em>' + ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownbed1 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownbed1 += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Furniture item added!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 170) {
    t.event = s.event;
    t.price = 1500;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 400;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "A fancy double bed that'll make a serious impression in any upper-middle-class home.</em> </div>",
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownbed2 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownbed2 += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Furniture item added!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 171) {
    t.event = s.event;
    t.price = 500;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 70;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A complete dinner set - table, chairs and tablecloth. Made from sturdy haal wood materials.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.owndinnerset += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.owndinnerset += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Furniture item added!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 172) {
    t.event = s.event;
    t.price = 200;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 40;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A sturdy work-bench with drawers and a haal-oil covered surface. Comes with one simple chair. </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.owndesk += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.owndesk += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Furniture item added!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 180) {
    if (s.owncondoc === undefined) {
      s.owncondoc = 0;
    }
    t.price = 25000;
    t.credcost = 25000;
    if (s.quest_ellen >= 10) {
      text(' ');
      t.price = 75000;
      text(' ');
      t.credcost = 75000;
      text(' ');
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' A forged slave contract that is automatically added to the IC census records when applied </em>' +
          '(Inventory &gt; Applicants)<em> to any <strong>Slave or Servant</strong>' +
          ' NPC, immediately turning them into <strong>Convicts</strong>' +
          '. The NPC will not suspect you had anything to do with it, suffering only a Happiness (-20) loss.  </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<br>');
          if (s.cash >= t.price && s.credit >= t.credcost) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.credit / t.credcost));
                  s.cash -= t.price * t.raanaQty;
                  s.owncondoc += 1 * t.raanaQty;
                  s.credit -= t.credcost * t.raanaQty;
                  s.removebutt = true;
                  s.event = 180;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.owncondoc += 1;
                  s.credit -= t.credcost;
                  s.removebutt = true;
                  s.event = 180;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to Inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            s.event = 180;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 182) {
    if (s.ownprospect === undefined) {
      s.ownprospect = 0;
    }
    t.event = s.event;
    t.price = 700;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'Everything a mineral and gemstone prospector needs: pans, tools, rope and a simple nanite lamp. <br>' +
          '<div class="tex8px"><br></div>' +
          ' Purchasing this item automatically opens up cave searching and gold camp deployment in districts that have prospecting enabled (Investigate Area). </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownprospect += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownprospect += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Gear added!</em></strong></center><br><br><p class="ulvendorown">Purchase</p>');
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 183) {
    t.price = 6700;
    if (s.worldstart >= 1) {
      t.price += 500;
    }
    if (s.diff >= 3) {
      t.price += 1000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A solid DuraSteel axe, forged by the mastersmiths of Crystal Heights.  <br><div class="tex8px"><br>' +
          '</div>' +
          ' Using this weapon with a STRENGTH value below 100 adds a noticeable damage penalty. Power strikes receive a +15 damage modification.  </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 183;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 183;
                  s.cash -= t.price * t.raanaQty;
                  s.owngaxe += 1 * t.raanaQty;
                  s.removebutt = true;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 183;
                  s.cash -= t.price;
                  s.owngaxe += 1;
                  s.removebutt = true;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 183;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +40 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> No<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Speed:</strong> Slow ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 183;
                    s.cash -= t.price * t.raanaQty;
                    s.owngaxe += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 183;
                    s.cash -= t.price;
                    s.owngaxe += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.wegacap === undefined) {
    s.wegacap = 10;
  }
  text(' ');
  if (s.event === 184) {
    t.price = 150000;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 15000;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 15000;
    }
    if (s.diff >= 3) {
      t.price += 25000;
    }
    if (s.wegacap <= -4) {
      t.price += 50000;
    }
    if (s.wegacap <= -2) {
      t.price += 50000;
    }
    if (s.wegacap <= 0) {
      t.price += 25000;
    }
    if (s.wegacap <= 1) {
      t.price += 25000;
    }
    if (s.wegacap <= 2) {
      t.price += 25000;
    }
    if (s.wegacap <= 4) {
      t.price += 25000;
    }
    if (s.wegacap <= 6) {
      t.price += 25000;
    }
    if (s.wegacap <= 8) {
      t.price += 25000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' A high-tech combat armor consisting of PIIR-coated ultra-thin DuraSteel plates with an interior nanite gel (TSR2) that activates under extreme stress (+5 Health/turn during combat encounters).  </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.ownwega !== true && s.seeall !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 184;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 184;
                s.cash -= t.price;
                s.ownwega = true;
                s.wegasoak = 43;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 43 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -20 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                link('Purchase', s.passa, () => {
                  s.event = 184;
                  s.cash -= t.price;
                  s.ownwega = true;
                  s.wegasoak = 43;
                  s.removebutt = true;
                  s.wegacap -= 1;
                });
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.ownwega === true && s.removebutt === true) {
          html(
            '<center><strong><em>Armor added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        text(' ');
        if (s.ownwega === true && s.removebutt === false) {
          html(
            '<center><strong><em>You already own this armor!</em></strong></center><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
        }
      });
    });
  }
  text(' ');
  if (s.event === 185) {
    t.price = 150000;
    if (s.faction.ikaanos.control <= 24) {
      t.price += 15000;
    }
    if (s.faction.ikaanos.prosp <= 19) {
      t.price += 15000;
    }
    if (s.wegacap <= -4) {
      t.price += 50000;
    }
    if (s.wegacap <= -2) {
      t.price += 50000;
    }
    if (s.wegacap <= 0) {
      t.price += 25000;
    }
    if (s.wegacap <= 1) {
      t.price += 25000;
    }
    if (s.wegacap <= 2) {
      t.price += 25000;
    }
    if (s.wegacap <= 4) {
      t.price += 25000;
    }
    if (s.wegacap <= 6) {
      t.price += 25000;
    }
    if (s.wegacap <= 8) {
      t.price += 25000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' A high-tech combat armor consisting of PIIR-coated ultra-thin DuraSteel plates with an interior nanite gel (TSR2) that activates under extreme stress (+5 Health/turn during combat encounters).  <br>' +
          '<div class="tex8px"><br></div> <strong>For NPCs only!</strong> </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seeall !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seeall = true;
              s.event = 185;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.wegacap / 1));
                  s.event = 185;
                  s.cash -= t.price * t.raanaQty;
                  s.ownslwega += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.wegacap -= 1 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 185;
                  s.cash -= t.price;
                  s.ownslwega += 1;
                  s.removebutt = true;
                  s.wegacap -= 1;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seeall === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Soak:</strong> 43 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Penalty:</strong> -20 DEX<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Condition:</strong> 100% ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 185;
                    s.cash -= t.price * t.raanaQty;
                    s.ownslwega += 1 * t.raanaQty;
                    s.removebutt = true;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 185;
                    s.cash -= t.price;
                    s.ownslwega += 1;
                    s.removebutt = true;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seeall;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Armor added to inventory!</em></strong></center><br><br>');
          timed('0.2s', () => {
            text(' ');
            s.event = 185;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          html('<p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text('  ');
  if (s.event === 186 && setup.raanaExpandedEnabledV1677('katana')) {
    t.price = 300000;
    t.credcost = 3000;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A paired Power Katana set balanced for Nitōjutsu. Its extreme offensive output demands exceptional coordination and cannot be used with DuraPlate, H.U.L.C. or W.E.G.A. armor.<br>' +
          '<br> <strong>NPC children with Nitōjutsu only.</strong></em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.seestuff !== true && s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 186;
            });
          });
          if (s.cash >= t.price && s.credit >= t.credcost) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 186;
                s.cash -= t.price;
                s.credit -= t.credcost;
                s.owndualpowerkatana += 1;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> 55 pts<br>');
            fadeIn('0.5s', () => {
              html('<strong>Speed:</strong> Medium<br>');
            });
            text(' ');
            fadeIn('1s', () => {
              html('<strong>Armor Piercing:</strong> Yes<br>');
            });
            text(' ');
            fadeIn('1.5s', () => {
              html('<strong>Requirement:</strong> Nitōjutsu, DEX 80+<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html('<strong>Mastery:</strong> DEX 80-99: -25 hit; Melee below 100: -25 hit; DEX 130+: +5 damage.<br>');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price && s.credit >= t.credcost) {
              el('div', { class: 'ulvendor' }, () => {
                link('Purchase', s.passa, () => {
                  s.event = 186;
                  s.cash -= t.price;
                  s.credit -= t.credcost;
                  s.owndualpowerkatana += 1;
                  s.removebutt = true;
                });
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Dual Power Katana added to inventory!</em></strong></center><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = 186;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 187) {
    t.backev = 187;
    t.price = 4;
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 1;
    }
    if (s.faction.ikaanos.prosp <= 14) {
      t.price += 2;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 1;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 2;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        show(t.price, '_price');
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.nanites));
      html(' units<br><strong>Market supply:</strong> Infinite ');
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.nanites += 1;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.nanites += 10;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.nanites += 50;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.nanites += 500;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.nanites += 2500;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 188) {
    t.event = s.event;
    t.price = 795;
    if (s.goldprice >= -100) {
      t.price += s.goldprice;
    }
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        html(
          '<em>A pristine gold necklace decorated with intricate patterns (+3 Beauty, +3 Charisma).</em><br>' +
            '<br><strong>Nika:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.weatherroll <= 1) {
            text('Glad you made it through the storm, my friend. This here is fine piece for your woman!');
          }
          text(' ');
          if (s.weatherroll === 2) {
            text('I sell this at discount price. Rainy day discount (laughter).');
          }
          text(' ');
          if (s.weatherroll === 3) {
            text('Extra price. Just for today, my friend.');
          }
          text(' ');
          if (s.weatherroll === 4) {
            text('I sell this for you very cheap, my friend.');
          }
          text(' ');
          if (s.weatherroll === 5) {
            text('Look at this fine piece of jewlery!');
          }
          text(' ');
          if (s.weatherroll >= 6) {
            text('Have you seen something as grand as this? I guess no!');
          }
          text(' ');
        });
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownnecklace3 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownnecklace3 += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Necklace added to inventory!</em></strong></center><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 189) {
    t.event = s.event;
    t.price = 14995;
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        html(
          '<em>' +
            'A fashionable diamond necklace decorated with a large centerpiece and 38 smaller rocks (+6 Beauty, +6 Charisma).</em>' +
            '<br><br><strong>Nika:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.weatherroll <= 1) {
            text('Look at this fine necklace. Cannot find cheaper anywhere in Ikaanos.');
          }
          text(' ');
          if (s.weatherroll === 2) {
            text("It's beautiful, yes?");
          }
          text(' ');
          if (s.weatherroll === 3) {
            text('You can afford this? That would impress me.');
          }
          text(' ');
          if (s.weatherroll === 4) {
            text('This one is for queens only (smiles).');
          }
          text(' ');
          if (s.weatherroll === 5) {
            text('This piece belongs in a royal family.');
          }
          text(' ');
          if (s.weatherroll >= 6) {
            text('What a piece. Worthy of an empress!');
          }
          text(' ');
        });
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownnecklace4 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownnecklace4 += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Necklace added to inventory!</em></strong></center><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 190) {
    t.event = s.event;
    t.price = 29995;
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        html(
          '<em>A gold necklace decorated with a large embryl stone (+7 Beauty, +7 Charisma).</em><br><br>' +
            '<strong>Nika:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.weatherroll <= 1) {
            text('This stone is magical. Brings great fortunes to the wearer.');
          }
          text(' ');
          if (s.weatherroll === 2) {
            text(
              'Look at this rock, friend. Carved from a large piece of Embryl found over a century ago at Beryll Downs.',
            );
          }
          text(' ');
          if (s.weatherroll === 3) {
            text('Embryl is the tears of Raana. This piece is priceless, my friend.');
          }
          text(' ');
          if (s.weatherroll === 4) {
            text('Only kings and queens wear embryl stones, my friend. You think you can afford this (smile)?');
          }
          text(' ');
          if (s.weatherroll === 5) {
            text('What a piece, right?');
          }
          text(' ');
          if (s.weatherroll >= 6) {
            text('Look at this necklace. Priceless.');
          }
          text(' ');
        });
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownnecklace5 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownnecklace5 += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Necklace added to inventory!</em></strong></center><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 191) {
    t.event = s.event;
    t.price = 395;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A set of training attire - perfect for dojo or riding sessions. Provides a +2 bonus if worn during training sessions and a +5 bonus if worn at gymnastics competitions.</em>' +
          ' <br><br> <strong>Only for female NPCs!</strong> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownriding += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownriding += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 192) {
    t.event = s.event;
    t.price = 375;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "A rare Christmas holiday dress that'll set the spirit for any special occasion. Was a popular traditional garment during the pre-Severance era.</em>" +
          ' <br><br> <strong>Only for female NPCs!</strong> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownholiday += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownholiday += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 193) {
    t.event = s.event;
    t.price = 3000;
    if (s.ownmegabed === undefined) {
      s.ownmegabed = 0;
    }
    if (s.faction.ikaanos.control <= 24) {
      t.price += 500;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A custom made Master bed for lords with exceptionally large harems. Can house up to eight additional NPCs.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownmegabed += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownmegabed += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Furniture item added!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 194) {
    t.event = s.event;
    t.price = 495;
    if (s.faction.ikaanos.prosp >= 90) {
      t.price += 50;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "A household servant dress that'll boost your Maid Influence gains. An assigned maid will also increase her chances of raising Discipline and Domestic if wearing this garment. </em>" +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownmaid += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownmaid += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 195) {
    t.event = s.event;
    t.price = 595;
    if (s.faction.ikaanos.prosp >= 90) {
      t.price += 50;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          "A footman/butler uniform that'll boost your servant Influence gains. An assigned footman will also increase his chances of raising Discipline and Domestic if wearing this garment. </em>" +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownsuit += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = t.event;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownsuit += 1;
                  s.removebutt = true;
                  s.event = t.event;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            s.event = t.event;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 196) {
    t.backev = 196;
    t.price = 5;
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 1;
    }
    if (s.faction.ikaanos.prosp >= 75) {
      t.price -= 1;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 1;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        show(t.price, '_price');
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.gpow));
      html(' units<br><strong>Market supply:</strong> Infinite ');
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.gpow += 1;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x1</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.gpow += 10;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.gpow += 50;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.gpow += 500;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.gpow += 2500;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 197) {
    t.backev = 197;
    t.price = 25;
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 1;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 1;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        show(t.price, '_price');
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.leather));
      html(' units<br><strong>Market supply:</strong> Infinite ');
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.leather += 1;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x1</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.leather += 10;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.leather += 50;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.leather += 500;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.leather += 2500;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 198) {
    t.backev = 198;
    t.price = 5;
    if (s.skincap <= 200) {
      t.price += 1;
    }
    if (s.skincap <= 20) {
      t.price += 5;
    }
    if (s.skincap <= 1) {
      t.price += 5;
    }
    if (s.faction.ikaanos.control <= 4) {
      t.price += 1;
    }
    if (s.faction.ikaanos.control <= 19) {
      t.price += 1;
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 1;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 1;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        show(t.price, '_price');
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.skins));
      html(' units<br><strong>Market supply:</strong> ');
      print(setup.formatNumber(s.skincap));
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price && s.skincap >= 1) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.skins += 1;
            s.removebutt = true;
            s.event = t.backev;
            s.skincap -= 1;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x1</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10 && s.skincap >= 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.skins += 10;
            s.removebutt = true;
            s.event = t.backev;
            s.skincap -= 10;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 50 && s.skincap >= 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.skins += 50;
            s.removebutt = true;
            s.event = t.backev;
            s.skincap -= 50;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500 && s.skincap >= 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.skins += 500;
            s.removebutt = true;
            s.event = t.backev;
            s.skincap -= 500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500 && s.skincap >= 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.skins += 2500;
            s.removebutt = true;
            s.event = t.backev;
            s.skincap -= 2500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 199) {
    t.backev = 199;
    t.price = 9;
    if (s.swagcap <= 500) {
      t.price += 2;
    }
    if (s.swagcap <= 100) {
      t.price += 5;
    }
    if (s.swagcap <= 1) {
      t.price += 5;
    }
    if (s.faction.ikaanos.control <= 4) {
      t.price += 1;
    }
    if (s.faction.ikaanos.control <= 19) {
      t.price += 1;
    }
    if (s.faction.ikaanos.prosp <= 4) {
      t.price += 1;
    }
    if (s.faction.ikaanos.prosp >= 90) {
      t.price -= 1;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        show(t.price, '_price');
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.swag));
      html(' units<br><strong>Market supply:</strong> ');
      print(setup.formatNumber(s.swagcap));
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price && s.swagcap >= 1) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.swag += 1;
            s.removebutt = true;
            s.event = t.backev;
            s.swagcap -= 1;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x1</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10 && s.swagcap >= 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.swag += 10;
            s.removebutt = true;
            s.event = t.backev;
            s.swagcap -= 10;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('   ');
      if (s.cash >= t.price * 50 && s.swagcap >= 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.swag += 50;
            s.removebutt = true;
            s.event = t.backev;
            s.swagcap -= 50;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500 && s.swagcap >= 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.swag += 500;
            s.removebutt = true;
            s.event = t.backev;
            s.swagcap -= 500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500 && s.swagcap >= 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.swag += 2500;
            s.removebutt = true;
            s.event = t.backev;
            s.swagcap -= 2500;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 200) {
    t.price = 1200000;
    t.credcost = 70000;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' This is the last known batch of military-grade W.E.G.A. cannisters still in existence. <br><br>' +
          ' <strong>Number of cannisters:</strong> 752. </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<br>');
          if (s.cash >= t.price && s.credit >= t.credcost && s.owncort === undefined) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.price;
                s.awega += 752;
                s.credit -= t.credcost;
                s.removebutt = true;
                s.event = 200;
                s.owncort = 1;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to Inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            s.event = 200;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 201) {
    t.price = 500000;
    t.credcost = 20000;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' One of very few remaining W.E.G.A. Autocannons, produced in Rostov, the industrial heart of the former PAC Empire.  <br>' +
          '<br> Comes with five W.E.G.A. cannisters. </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          text(' ');
          if (s.credit >= t.credcost) {
            el('center', {}, () => {
              html('<strong>INFLUENCE COST:</strong> ');
              print(setup.formatNumber(t.credcost));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient Influence (');
                print(setup.formatNumber(t.credcost));
                text(')');
              });
            });
          }
          html('<br>');
          if (s.cash >= t.price && s.credit >= t.credcost && s.ownicea === undefined) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.price;
                s.owncyber += 1;
                s.credit -= t.credcost;
                s.removebutt = true;
                s.event = 201;
                s.ownicea = 1;
                s.awega += 5;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to Inventory!</em></strong></center><br><br><br>' +
              '<p class="ulvendorown">Purchase</p>',
          );
          timed('0.3s', () => {
            text(' ');
            s.event = 201;
            text(' ');
            goto(s.passa);
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 202) {
    t.backev = 202;
    if (s.goldprice === undefined) {
      s.goldprice = 0;
    }
    t.price = 220;
    if (s.faction.ikaanos.control <= 4) {
      t.price += 10;
    }
    if (s.faction.ikaanos.control <= 9) {
      t.price += 5;
    }
    if (s.goldprice >= -100) {
      t.price += s.goldprice;
    }
    el('center', {}, () => {
      el('strong', {}, () => {
        text('COST: $');
        show(t.price, '_price');
        text('/unit');
      });
    });
    el('center', {}, () => {
      html('<strong>Owned:</strong> ');
      print(setup.formatNumber(s.gold));
      html(' units<br><br>');
    });
    html('<br>');
    el('div', { class: 'row center' }, () => {
      if (s.cash >= t.price) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x1', s.passa, () => {
            s.cash -= t.price;
            s.gold += 1;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x1</div>');
      }
      text('   ');
      if (s.cash >= t.price * 10 && s.skincap >= 10) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x10', s.passa, () => {
            s.cash -= t.price * 10;
            s.gold += 10;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x10</div>');
      }
      text('  ');
      if (s.cash >= t.price * 50) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x50', s.passa, () => {
            s.cash -= t.price * 50;
            s.gold += 50;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x50</div>');
      }
      text('   ');
      if (s.cash >= t.price * 500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x500', s.passa, () => {
            s.cash -= t.price * 500;
            s.gold += 500;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x500</div>');
      }
      text('   ');
      if (s.cash >= t.price * 2500) {
        el('div', { class: 'sellbutt ulvendorhalf' }, () => {
          link('x2,500', s.passa, () => {
            s.cash -= t.price * 2500;
            s.gold += 2500;
            s.removebutt = true;
            s.event = t.backev;
          });
        });
      } else {
        html('<div class="sellbutt ulvendorhalfown">x2,500</div>');
      }
    });
  }
  text(' ');
  if (s.event === 203) {
    t.price = 60;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' A worn combat helmet carrying the insignia of The Spartan Company.  </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.price;
                s.ownspartanhelmet = 1;
                s.removebutt = true;
                s.event = 203;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Item added!</em></strong></center><br><br><p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text(' ');
  if (s.event === 204) {
    t.price = 4500;
    if (s.diff >= 3) {
      t.price += 500;
    }
    if (s.days >= 500) {
      t.price += 500;
    }
    if (s.days >= 1500) {
      t.price += 500;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          ' A powerful revolver equipped with a PetraGrade anti-recoil module and a W.A.Z. target pointer. Was considered as the most powerful single-handed weapon right before The Severance. Uses .50 cal ammunition. <br>' +
          '<div class="tex5px"><br></div> <strong>Special effect:</strong> +15 hit bonus in close combat. </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 204;
            });
          });
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.event = 204;
                  s.cash -= t.price * t.raanaQty;
                  s.ownr55 += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.a50 += 10 * t.raanaQty;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.event = 204;
                  s.cash -= t.price;
                  s.ownr55 += 1;
                  s.removebutt = true;
                  s.a50 += 10;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 204;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +35/+45 pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> Yes<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Recoil:</strong> None ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price) {
              el('div', { class: 'ulvendor' }, () => {
                if (setup.raanaModuleEnabledV16146('custom_trading')) {
                  link('Purchase', s.passa, () => {
                    t.raanaQty = Math.floor(t.raanaShopQty);
                    t.raanaQty = Math.max(1, t.raanaQty);
                    t.raanaQty = Math.min(100000, t.raanaQty);
                    t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                    s.event = 204;
                    s.cash -= t.price * t.raanaQty;
                    s.ownr55 += 1 * t.raanaQty;
                    s.removebutt = true;
                    s.a50 += 10 * t.raanaQty;
                  });
                } else {
                  link('Purchase', s.passa, () => {
                    s.event = 204;
                    s.cash -= t.price;
                    s.ownr55 += 1;
                    s.removebutt = true;
                    s.a50 += 10;
                  });
                }
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 205) {
    t.price = 700000;
    if (s.diff >= 3) {
      t.price += 100000;
    }
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A unique Pre-Severance durasteel minigun known as "The Defiler". Using this weapon with a STRENGTH value below 100 adds a noticeable chance penalty. <br>' +
          '<br> <strong>*AoE damage effect.</strong> </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt === false && s.seestuff !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<div class="tex3-5px"><br></div>');
          el('div', { class: 'ulvendor' }, () => {
            link('View stats', s.passa, () => {
              s.seestuff = true;
              s.event = 205;
            });
          });
          if (s.cash >= t.price && s.owndefiler === undefined) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 205;
                s.cash -= t.price;
                s.ownminigun += 1;
                s.removebutt = true;
                s.owndefiler = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html(
            '<center><strong><em>Item added to inventory!</em></strong></center><br><br><p class="ulvendorown">' +
              'Purchase</p>',
          );
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 205;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.seestuff === true) {
          el('div', { class: 'wpstats' }, () => {
            html('<strong>Damage:</strong> +85* pts <br>');
            fadeIn('1s', () => {
              html(' <strong>Armor piercing:</strong> Yes<br>');
            });
            text(' ');
            fadeIn('2s', () => {
              html(' <strong>Recoil:</strong> High ');
            });
          });
          timed('1s', () => {
            text(' ');
            if (s.cash >= t.price && s.owndefiler === undefined) {
              el('div', { class: 'ulvendor' }, () => {
                link('Purchase', s.passa, () => {
                  s.event = 205;
                  s.cash -= t.price;
                  s.ownminigun += 1;
                  s.removebutt = true;
                  s.owndefiler = true;
                });
              });
            } else {
              html('<p class="ulvendorown">Purchase</p>');
            }
            text(' ');
          });
          text(' ');
          delete s.seestuff;
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 206) {
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'A legendary book that details every part of the female mind, including its biological, psychological  and spiritual levels, with the purpose of using that knowledge to understand her natural submissive energies.</em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.bondbook5 <= 0) {
          text(' ');
          if (s.cash >= 2450) {
            html('<center><strong>PRICE:</strong> $2,450</center>');
          } else {
            html('<center><strong>Insufficient funds ($2,450)</strong></center>');
          }
          html(' <strong>Output: 9-14 points</strong><br><br>');
          if (s.cash >= 2450) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 206;
                s.cash -= 2450;
                s.bondbook5 = 1;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.bondbook5 >= 1) {
          html(
            '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 9-14 points</strong><br>' +
              '<br><p class="ulvendorown">Purchase</p>',
          );
        }
        html('<br><br>');
      });
    });
  }
  text(' ');
  if (s.event === 207) {
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em>' +
          'Sundering Minds was officially banned in 2440 and only a few copies remain today. It details the "Total Domination" approach by Harney Duvalier, the last official Grand Hierophant of The Two Moons, </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.manibook5 <= 0) {
          text(' ');
          if (s.cash >= 4000) {
            html('<center><strong>PRICE:</strong> $4,000</center>');
          } else {
            html('<center><strong>Insufficient funds ($4,000)</strong></center>');
          }
          html(' <strong>Output: 9-14 points</strong><br><br>');
          if (s.cash >= 4000) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.event = 207;
                s.cash -= 4000;
                s.manibook5 = 1;
                s.removebutt = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.manibook5 >= 1) {
          html(
            '<center><strong><em>Skill book added!</em></strong></center><strong>Output: 9-14 points</strong><br>' +
              '<br><p class="ulvendorown">Purchase</p>',
          );
        }
        html('<br><br>');
      });
    });
  }
  text(' ');
  if (s.event === 208) {
    t.price = 5000;
    el('div', { class: 'row' }, () => {
      el('div', { class: 'vendorinfonew' }, () => {
        el('em', {}, () => {
          html(
            ' A box of over one hundred different clothing items in a wide variety of sizes. Most are of a revealing nature. <br>' +
              '<br>',
          );
          if (s.ownskimpybox === undefined) {
            text('Purchasing this box opens up a unique "Revealing outfit" (NPC > Inventory) for some select NPCs.');
          } else {
            html('<strong>You already own this item!</strong>');
          }
          text(' ');
        });
      });
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price && s.ownskimpybox === undefined) {
            el('div', { class: 'ulvendor' }, () => {
              link('Purchase', s.passa, () => {
                s.cash -= t.price;
                s.ownskimpybox = 1;
                s.removebutt = true;
                s.event = 208;
              });
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Item added!</em></strong></center><br><br><p class="ulvendorown">Purchase</p>');
        }
      });
    });
  }
  text(' ');
  if (s.event === 209) {
    t.price = 500;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em> A formal suit of the latest fashion that provides a <strong>' +
          '+2 Charisma</strong> and <strong>+2 Beauty</strong> modifier when equipped. <br><br>' +
          ' An assigned footman will also increase his chances of raising Discipline and Domestic if wearing this garment.  </em>' +
          ' </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownsuit += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 209;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownsuit += 1;
                  s.removebutt = true;
                  s.event = 209;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Item added!</em></strong></center><br><br><p class="ulvendorown">Purchase</p>');
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 209;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  if (s.event === 210) {
    t.price = 400;
    el('div', { class: 'row' }, () => {
      html(
        '<div class="vendorinfonew"> <em> A wool robe suited for religious gatherings. <br><br>' +
          ' Provides a <strong>+1 Charisma</strong> modifier and a <strong>+10 Convert chance bonus</strong>' +
          ' when equipped.  </em> </div>',
      );
      el('div', { class: 'vendorbuynew' }, () => {
        if (s.removebutt !== true) {
          text(' ');
          if (s.cash >= t.price) {
            el('center', {}, () => {
              html('<strong>PRICE:</strong> $');
              print(setup.formatNumber(t.price));
            });
          } else {
            el('center', {}, () => {
              el('strong', {}, () => {
                text('Insufficient funds ($');
                print(setup.formatNumber(t.price));
                text(')');
              });
            });
          }
          html('<br><br>');
          if (s.cash >= t.price) {
            el('div', { class: 'ulvendor' }, () => {
              if (setup.raanaModuleEnabledV16146('custom_trading')) {
                link('Purchase', s.passa, () => {
                  t.raanaQty = Math.floor(t.raanaShopQty);
                  t.raanaQty = Math.max(1, t.raanaQty);
                  t.raanaQty = Math.min(100000, t.raanaQty);
                  t.raanaQty = Math.min(t.raanaQty, Math.floor(s.cash / t.price));
                  s.cash -= t.price * t.raanaQty;
                  s.ownrobe += 1 * t.raanaQty;
                  s.removebutt = true;
                  s.event = 210;
                });
              } else {
                link('Purchase', s.passa, () => {
                  s.cash -= t.price;
                  s.ownrobe += 1;
                  s.removebutt = true;
                  s.event = 210;
                });
              }
            });
          } else {
            html('<p class="ulvendorown">Purchase</p>');
          }
          text(' ');
        }
        text(' ');
        if (s.removebutt === true) {
          html('<center><strong><em>Item added!</em></strong></center><br><br><p class="ulvendorown">Purchase</p>');
          timed('0.2s', () => {
            text(' ');
            goto(s.passa);
            text(' ');
            s.event = 210;
            text(' ');
          });
          text(' ');
        }
      });
    });
  }
  text(' ');
  s.event = 0;
}
