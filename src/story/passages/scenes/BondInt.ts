// Migrated from Twine passage "BondInt".
import { el, hovertip, html, print, s, setup, show, t, text } from '../../api';

export const meta = { name: 'BondInt', tags: [] };

export default function p_BondInt() {
  if (t.isinspanking !== true) {
    text(' ');
    t.health = s.health;
    text(' ');
    t.traittough = s.traittough;
    text(' ');
    t.humiliation = s.humiliation;
    text(' ');
    t.pussywear = s.pussywear;
    text(' ');
    t.oralwear = s.oralwear;
    text(' ');
    t.analwear = s.analwear;
    text(' ');
    t.nipplewear = s.nipplewear;
    text(' ');
  }
  if (s.ver >= 10830) {
    text(' ');
    t.toughness = t.npc.toughness;
    text(' ');
  }
  el('div', { class: 'interactboxup' }, () => {
    el('div', { class: 'row' }, () => {
      html('<div class="wearname"> <div class="notop tex16px"> <strong>HEALTH</strong> </div> </div>');
      el('div', { class: 'wearholder bondhealth' }, () => {
        el('meter', { class: 'bondhealth', value: String(t.health), min: '0', max: String(t.toughness) });
      });
    });
    html('<div class="tex4px"><br></div>');
    el('div', { class: 'row' }, () => {
      html('<div class="wearname"> <strong>HUMILIATION</strong> </div>');
      el('div', { class: 'wearholder' }, () => {
        el('progress', { class: 'wearmeter', value: String(t.humiliation), min: '0', max: '15' });
      });
    });
    el('div', { class: 'row' }, () => {
      html('<div class="wearname"> <strong>PUSSY WEAR</strong> </div>');
      el('div', { class: 'wearholder' }, () => {
        el('progress', { class: 'wearmeter', value: String(t.pussywear), min: '0', max: '100' });
      });
    });
    el('div', { class: 'row' }, () => {
      html('<div class="wearname"> <strong>ANAL WEAR</strong> </div>');
      el('div', { class: 'wearholder' }, () => {
        el('progress', { class: 'wearmeter', value: String(t.analwear), min: '0', max: '100' });
      });
    });
    if (t.isinbond === true || t.isinbond2 === true || t.bondsex === true) {
      el('div', { class: 'row' }, () => {
        html('<div class="wearname"> <strong>NIPPLE WEAR</strong> </div>');
        el('div', { class: 'wearholder' }, () => {
          el('progress', { class: 'wearmeter', value: String(t.nipplewear), min: '0', max: '100' });
        });
      });
    }
    el('div', { class: 'row' }, () => {
      html('<div class="wearname"> <strong>ORAL WEAR</strong> </div>');
      el('div', { class: 'wearholder' }, () => {
        el('progress', { class: 'wearmeter', value: String(t.oralwear), min: '0', max: '100' });
      });
    });
    html('<div class="tex3px"><br></div>');
    if (t.isinbond === true || t.isinbond2 === true || t.bondsex === true || t.spanking === true) {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholder' }, () => {
          hovertip(
            () => {
              html('strikes this session. <br><br><strong>Total:</strong> ');
              print(setup.formatNumber(t.npc.whipmarkstot));
              text(' ');
            },
            () => {
              html('<strong>STRIKES</strong> ');
            },
          );
          html('<br>');
          show(s.landedstrikes, '$landedstrikes');
        });
        el('div', { class: 'resholder' }, () => {
          html('<strong>DEFIANCE</strong><br>');
          show(s.defcount, '$defcount');
          text('/100 ');
        });
        el('div', { class: 'resholder' }, () => {
          hovertip(
            () => {
              html('Orgasms had today.<br><br><strong>Total:</strong> ');
              print(setup.formatNumber(t.npc.orgtot));
              text('. ');
              if (t.npc.traitkali >= 1) {
                html('<br><strong>Legendary orgasms:</strong> ');
                print(setup.formatNumber(t.npc.traitkali));
                text('.');
              }
              text(' ');
            },
            () => {
              html('<strong>ORGASMS</strong>');
            },
          );
          html('<br>');
          show(t.npc.orgtoday, '_npc.orgtoday');
        });
      });
    } else {
      text(' ');
      if (t.sextime2 === true) {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'resholder' }, () => {
            html('<strong>ORAL (skill)</strong><br>');
            show(s.oraltimetotal, '$oraltimetotal');
            text(' mins');
          });
          el('div', { class: 'resholder' }, () => {
            html('<strong>VAGINAL (skill)</strong><br>');
            show(s.pussytimetotal, '$pussytimetotal');
            text(' mins');
          });
          el('div', { class: 'resholder' }, () => {
            html('<strong>ANAL (skill)</strong><br>');
            show(s.analtimetotal, '$analtimetotal');
            text(' mins');
          });
        });
      } else {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'resholder' }, () => {
            hovertip(
              () => {
                html('Orgasms had today.<br><br><strong>Total:</strong> ');
                print(setup.formatNumber(t.npc.orgtot));
                text('. ');
                if (t.npc.traitkali >= 1) {
                  html('<br><strong>Legendary orgasms:</strong> ');
                  print(setup.formatNumber(t.npc.traitkali));
                  text('.');
                }
              },
              () => {
                html('<strong>ORGASMS</strong>');
              },
            );
            html('<br>');
            show(t.npc.orgtoday, '_npc.orgtoday');
          });
          el('div', { class: 'resholder' }, () => {
            html('<strong>ORAL</strong><br>');
            show(s.oraltimetotal, '$oraltimetotal');
            text(' mins');
          });
          el('div', { class: 'resholder' }, () => {
            html('<strong>VAGINAL</strong><br>');
            show(s.pussytimetotal, '$pussytimetotal');
            text(' mins');
          });
          el('div', { class: 'resholder' }, () => {
            html('<strong>ANAL</strong><br>');
            show(s.analtimetotal, '$analtimetotal');
            text(' mins');
          });
        });
      }
      text(' ');
    }
  });
}
