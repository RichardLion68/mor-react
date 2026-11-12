// Migrated from Twine passage "ShowGathererReport" (tags: nobr).
import { StateApi, continueLoop, el, html, image, loop, print, s, show, t, text, values } from '../../api';

export const meta = { name: 'ShowGathererReport', tags: ['nobr'] };

export default function p_ShowGathererReport() {
  if (s.npc_am) {
    text(' ');
    t.merch = 0;
    text(' ');
    t.stims = 0;
    text(' ');
    t.cells = 0;
    text(' ');
    t.dura = 0;
    text(' ');
    t.art1 = 0;
    text(' ');
    t.art2 = 0;
    text(' ');
    t.art3 = 0;
    text(' ');
    t.food = 0;
    text(' ');
    t.meat = 0;
    text(' ');
    t.leather = 0;
    text(' ');
    t.skins = 0;
    text(' ');
    t.pelts = 0;
    text('    ');
    loop(values(s.npc), (v) => {
      t.current_npc = v;
      text('       ');
      if (t.current_npc.state != 1 || t.current_npc.reports === undefined) {
        text('           ');
        continueLoop();
        text('       ');
      }
      text('              ');
      if (t.current_npc.reports[2].length !== 0) {
        text('       \t');
        t.merch += t.current_npc.reports[2][0];
        text('       \t');
        t.stims += t.current_npc.reports[2][1];
        text('       \t');
        t.cells += t.current_npc.reports[2][2];
        text('       \t');
        t.dura += t.current_npc.reports[2][3];
        text('       \t');
        t.art1 += t.current_npc.reports[2][4];
        text('       \t');
        t.art2 += t.current_npc.reports[2][5];
        text('       \t');
        t.art3 += t.current_npc.reports[2][6];
        text('              ');
      } else if (t.current_npc.reports[3].length !== 0) {
        text('         ');
        t.food += t.current_npc.reports[3][0];
        text('       \t');
        t.meat += t.current_npc.reports[3][1];
        text('       \t');
        t.leather += t.current_npc.reports[3][2];
        text('       \t');
        t.skins += t.current_npc.reports[3][3];
        text('       \t');
        t.pelts += t.current_npc.reports[3][4];
        text('       ');
      }
      text('   ');
    });
    text(' ');
  }
  el('div', { id: 'wrapper2' }, () => {
    html('<center><h2>GATHERER REPORT</h2></center><hr><br>');
    if (t.merch !== 0) {
      html('<center> <strong>- SCAVENGER YIELD -</strong> </center><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/swag.png');
          html(' <strong>MERCHANDISE</strong><br>');
          show(t.merch, '_merch');
          text(' units ');
        });
      });
      html('<br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/tendstims.png');
          html(' <strong>TENDSTIMS</strong><br>');
          show(t.stims, '_stims');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/aenergy.png');
          html(' <strong>ENERGY CELLS</strong><br>');
          show(t.cells, '_cells');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/durasteel.png');
          html(' <strong>DURASTEEL</strong><br>');
          show(t.dura, '_dura');
          text(' units ');
        });
      });
      html('<br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/art1.png');
          html(' <strong>ARTIFACT (C)</strong><br>');
          show(t.art1, '_art1');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/art2.png');
          html(' <strong>ARTIFACT (UC)</strong><br>');
          show(t.art2, '_art2');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/art3.png');
          html(' <strong>ARTIFACT (UC+)</strong><br>');
          show(t.art3, '_art3');
          text(' units ');
        });
      });
      html('<br><br>');
    }
    text(' ');
    if (t.food !== 0 || t.meat !== 0) {
      html('<br><br><center> <strong>- HUNTER YIELD -</strong> </center><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/foodration.png');
          html(' <strong>FOOD</strong><br>');
          show(t.food, '_food');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/meat.png');
          html(' <strong>RAW MEAT</strong><br>');
          show(t.meat, '_meat');
          text(' units ');
        });
      });
      html('<br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/leather.png');
          html(' <strong>LEATHER</strong><br>');
          show(t.leather, '_leather');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/skins.png');
          html(' <strong>SKINS</strong><br>');
          show(t.skins, '_skins');
          text(' units ');
        });
        el('div', { class: 'resholderbig' }, () => {
          image(s.imgpath + 'Stuff/Materials/pelt.png');
          html(' <strong>PELTS</strong><br>');
          show(t.pelts, '_pelts');
          text(' units ');
        });
      });
      html('<br><br><br>');
      el('center', {}, () => {
        if (s.huntinggrounds && s.hunterreport) {
          text(' \t\t');
          t.writeheader = true;
          text('     \t');
          for (t.hground of values(s.hunterreport[0])) {
            text('     \t\t');
            if (t.hground[2] !== 0) {
              text('         \t\t');
              if (t.writeheader === true) {
                text('             \t\t');
                print('Yesterday they have been active in the following hunting grounds:');
                html('<br>');
                t.writeheader = false;
              }
              text('              \t');
              t.text =
                t.hground[0] +
                ': The population was reduced by ' +
                t.hground[2] +
                '. <br>Expected population after the hunt: ' +
                s.hunterreport[2][t.hground[1]] +
                '.';
              text('              \t');
              print(t.text);
              html('<br>');
            }
            text('     \t');
          }
          html('<br>');
        }
        text(' \t');
        if (s.hunterweapon && s.hunterreport) {
          text(' \t\t');
          t.writeheader = true;
          text('     \t');
          for (t.weapon of values(s.hunterreport[1])) {
            text('     \t\t');
            if (t.weapon[6] !== 0) {
              text('         \t\t');
              if (t.writeheader === true) {
                text('             \t\t');
                print('Yesterday they used the following ammunitions:');
                html('<br>');
                t.writeheader = false;
              }
              text('              \t');
              t.text =
                t.weapon[6] + ' ' + t.weapon[7] + '; currently ' + StateApi.variables[t.weapon[1]] + ' left in stock.';
              text('              \t');
              print(t.text);
              html('<br>');
            }
            text('     \t');
          }
          text(' \t');
        }
      });
    }
    text('  ');
    if (t.merch == 0 && (t.food == 0 || t.meat == 0)) {
      html(
        '<center> <strong><em>Your scavengers and hunters have not collected any items!</em></strong>' + ' </center>',
      );
    }
  });
}
