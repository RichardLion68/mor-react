// Migrated from Twine passage "FacOver" (tags: nobr).
import { el, html, s, t, text } from '../../api';

export const meta = { name: 'FacOver', tags: ['nobr'] };

export default function p_FacOver() {
  el('div', { class: 'interactbox' }, () => {
    html(
      '<center><div class="tex17px"><strong>- LOCATION OVERVIEW -</strong></div></center>' +
        '<div class="tex7px"><br></div>',
    );
    if (s.gemstone >= 1) {
      html('<div class="tex5px"><br></div>');
      el('center', {}, () => {
        html('<strong>GEMSTONE AVAILABILITY</strong><br>');
        if (s.wopos <= 99) {
          el('progress', { value: String(t.min.gemstones), max: '100' });
        } else {
          el('progress', { value: String(t.min.gemstones), max: '500' });
        }
        html('<br><div class="tex5px"><br></div><strong>CURRENT ZONE</strong><br>');
        if (s.curloc === 0) {
          text('Main hallway (+0)');
        }
        text(' ');
        if (s.wopos === 115) {
          text('  ');
          if (s.curloc === 1) {
            html('Desolated hallway <div class="green">(+10)</div>');
          }
          text(' ');
          if (s.curloc === 2) {
            html('Charuck boneyard <div class="green">(+15)</div>');
          }
          text(' ');
          if (s.curloc === 3) {
            html('Stalactite Cathedral <div class="green">(+3)</div>');
          }
          text(' ');
          if (s.curloc === 4) {
            html('The Pits <div class="green">(+8)</div>');
          }
          text(' ');
          if (s.curloc === 5) {
            html('The Dark Hollow <div class="red">(-10)</div>');
          }
          text(' ');
          if (s.curloc === 6) {
            html('Charuck Tunnel <div class="red">(-15)</div>');
          }
          text(' ');
          if (s.curloc === 7) {
            html('Medium corridor <div class="red">(-8)</div>');
          }
          text(' ');
          if (s.curloc === 8) {
            html('Water-filled corridor <div class="red">(-12)</div>');
          }
          text(' ');
        } else if (s.wopos === 135) {
          text('  ');
          if (s.curloc === 1) {
            html('The Dung Hole <div class="green">(+10)</div>');
          }
          text(' ');
          if (s.curloc === 2) {
            html('The Graveyard <div class="green">(+15)</div>');
          }
          text(' ');
          if (s.curloc === 3) {
            html('Stalactite Hollow <div class="green">(+3)</div>');
          }
          text(' ');
          if (s.curloc === 4) {
            html('Medium corridor <div class="green">(+8)</div>');
          }
          text(' ');
          if (s.curloc === 5) {
            html('The Empty Hollow <div class="red">(-10)</div>');
          }
          text(' ');
          if (s.curloc === 6) {
            html('Decending tunnel <div class="red">(-15)</div>');
          }
          text(' ');
          if (s.curloc === 7) {
            html('Large corridor <div class="red">(-8)</div>');
          }
          text(' ');
          if (s.curloc === 8) {
            html('The Chasm <div class="red">(-12)</div>');
          }
          text(' ');
        } else if (s.wopos === 140) {
          text('  ');
          if (s.curloc === 1) {
            html('Raana\'s Shrine <div class="green">(+10)</div>');
          }
          text(' ');
          if (s.curloc === 2) {
            html('Bela\'s Hollow <div class="green">(+15)</div>');
          }
          text(' ');
          if (s.curloc === 3) {
            html('Stalactite cave <div class="green">(+3)</div>');
          }
          text(' ');
          if (s.curloc === 4) {
            html('The Ashen Hollows <div class="green">(+8)</div>');
          }
          text(' ');
          if (s.curloc === 5) {
            html('Large hallway <div class="red">(-10)</div>');
          }
          text(' ');
          if (s.curloc === 6) {
            html('Burrowing tunnel <div class="red">(-15)</div>');
          }
          text(' ');
          if (s.curloc === 7) {
            html('Large corridor <div class="red">(-8)</div>');
          }
          text(' ');
          if (s.curloc === 8) {
            html('The Abyss <div class="red">(-12)</div>');
          }
          text(' ');
        } else {
          text(' ');
          if (s.curloc === 1) {
            html('Dry corridor <div class="green">(+10)</div>');
          }
          text(' ');
          if (s.curloc === 2) {
            html('Grand chamber <div class="green">(+15)</div>');
          }
          text(' ');
          if (s.curloc === 3) {
            html('Stalactite Hall <div class="green">(+3)</div>');
          }
          text(' ');
          if (s.curloc === 4) {
            html('Crystal Vein <div class="green">(+8)</div>');
          }
          text(' ');
          if (s.curloc === 5) {
            html('Rupture <div class="red">(-10)</div>');
          }
          text(' ');
          if (s.curloc === 6) {
            html('Dark Grotto <div class="red">(-15)</div>');
          }
          text(' ');
          if (s.curloc === 7) {
            html('Charcoal Hollow <div class="red">(-8)</div>');
          }
          text(' ');
          if (s.curloc === 8) {
            html('Water-filled corridor <div class="red">(-12)</div>');
          }
          text(' ');
        }
      });
    }
    text(' ');
    if (s.goldpan >= 1) {
      el('center', {}, () => {
        html('<strong>GOLD ORE AVAILABILITY</strong><br>');
        el('progress', { value: String(t.min.goldore), max: '14000' });
      });
    }
  });
}
