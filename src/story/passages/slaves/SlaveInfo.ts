// Migrated from Twine passage "SlaveInfo" (tags: nobr).
import { el, hovertip, html, image, include, print, s, setup, show, t, text } from '../../api';

export const meta = { name: 'SlaveInfo', tags: ['nobr'] };

export default function p_SlaveInfo() {
  if (s.wopos === 63 || s.wopos === 93) {
    text('  ');
    if (t.newranok === true && s.ran_pussyxp >= 0 && s.action1 === true) {
      el('div', { class: 'topslaveholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'resholdersmall' }, () => {
            if (s.auxp <= 99) {
              hovertip(
                () => {
                  html(
                    '<center><strong>- Sexual details -</strong><br><br>required Slaver experience<br> 100+</center>',
                  );
                },
                () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/button_s.png');
                  });
                },
              );
            } else {
              hovertip(
                () => {
                  html('<center><strong>- Sexual details -</strong></center><br><strong>Vaginal experience:</strong> ');
                  show(s.ran_pussyxp, '$ran_pussyxp');
                  html('.<br><strong>Oral experience:</strong> ');
                  show(s.ran_oralxp, '$ran_oralxp');
                  html('.<br><strong>Anal experience:</strong> ');
                  show(s.ran_analxp, '$ran_analxp');
                  html('.<br>');
                },
                () => {
                  image(s.imgpath + 'Butt/button_s.png');
                  text(' ');
                },
              );
              text(' ');
            }
          });
          el('div', { class: 'resholdersmall' }, () => {
            if (s.auxp <= 299) {
              hovertip(
                () => {
                  html(
                    '<center><strong>- character details -</strong><br><br>required Slaver experience<br> 300+</center>',
                  );
                },
                () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/button_c.png');
                  });
                },
              );
            } else {
              hovertip(
                () => {
                  html('<center><strong>- character details -</strong></center><br><strong>Fame:</strong> ');
                  show(s.ran_warfame, '$ran_warfame');
                  html('.<br><strong>Prestige:</strong> ');
                  show(s.ran_prest, '$ran_prest');
                  html('.<br>');
                  if (s.ran_traitaddict >= 1) {
                    html('<br>This NPC suffers from an addiction!');
                  }
                },
                () => {
                  image(s.imgpath + 'Butt/button_c.png');
                  text(' ');
                },
              );
              text(' ');
            }
          });
          el('div', { class: 'resholdersmall' }, () => {
            if (s.auxp <= 499) {
              hovertip(
                () => {
                  html(
                    '<center><strong>- religious details -</strong><br><br>required Slaver experience<br> 500+</center>',
                  );
                },
                () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/button_r.png');
                  });
                },
              );
            } else {
              hovertip(
                () => {
                  html('<center><strong>- religious details -</strong></center><br><strong>Religion:</strong>  ');
                  if (s.ran_traitrel === 1) {
                    text('Atheist.');
                  }
                  text(' ');
                  if (s.ran_traitrel === 2 || s.ran_traitrel === 3) {
                    text('CTM.');
                  }
                  text(' ');
                  if (s.ran_traitrel === 4) {
                    text('Aesir.');
                  }
                  text(' ');
                  if (s.ran_traitrel === 5) {
                    text('Christian.');
                  }
                  text(' ');
                  if (s.ran_traitrel === 6) {
                    text('Cult of the elder.');
                  }
                  text(' ');
                  if (s.ran_traitrel === 7) {
                    text('Buddhist.');
                  }
                  text(' ');
                  if (s.ran_traitrel === 8) {
                    text('Muslim.');
                  }
                  text(' ');
                  if (s.ran_traitrel === 9) {
                    text('Red tide.');
                  }
                  text(' ');
                  if (s.ran_traitrel === 10) {
                    text('Hindu.');
                  }
                  text(' ');
                  if (s.ran_traitrel === 11) {
                    text('Dagosa cult.');
                  }
                  text(' ');
                  if (s.ran_traitrel === 12) {
                    text('Hellenist.');
                  }
                  text(' ');
                  if (s.ran_traitrel === 66) {
                    text('Unknown.');
                  }
                  html('<br><strong>Devotion:</strong> ');
                  show(s.ran_devotion, '$ran_devotion');
                  html('.<br>');
                },
                () => {
                  image(s.imgpath + 'Butt/button_r.png');
                  text(' ');
                },
              );
              text(' ');
            }
          });
          el('div', { class: 'resholdersmall' }, () => {
            if (s.auxp <= 799 && s.state >= 1) {
              hovertip(
                () => {
                  html(
                    '<center><strong>- trait details -</strong><br><br>required Slaver experience<br> 800+</center>',
                  );
                },
                () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/button_t.png');
                  });
                },
              );
            } else {
              hovertip(
                () => {
                  html('<center><strong>- trait details -</strong></center>');
                  if (s.ran_traitadvoc >= 1) {
                    html('Advocate<br>');
                  }
                  text(' ');
                  if (s.ran_traitanal >= 51) {
                    html('Anal fixation<br>');
                  }
                  text('  ');
                  if (s.ran_traitartisan >= 51) {
                    html('Artisan<br>');
                  }
                  text('  ');
                  if (s.ran_traitatt >= 5) {
                    html('Attention whore<br>');
                  }
                  text('  ');
                  if (s.ran_traitber >= 1) {
                    html('Berserker<br>');
                  }
                  text('  ');
                  if (s.ran_traitaggro >= 75) {
                    html('Bloodthirsty<br>');
                  }
                  text('  ');
                  if (s.ran_traitbrat >= 51) {
                    html('Bratty<br>');
                  }
                  text('  ');
                  if (s.ran_traitbrawler >= 51) {
                    html('Brawler<br>');
                  }
                  text('  ');
                  if (s.ran_traitcrack >= 1) {
                    html('Crackshot<br>');
                  }
                  text('  ');
                  if (s.ran_traitdaddy >= 1) {
                    html('Daddy issues<br>');
                  }
                  text('  ');
                  if (s.ran_traitdelicate >= 50) {
                    html('Delicate<br>');
                  }
                  text('  ');
                  if (s.ran_traitemo >= 50) {
                    html('Detached<br>');
                  }
                  text('  ');
                  if (s.ran_traitdom >= 51) {
                    html('Dominant<br>');
                  }
                  text('  ');
                  if (s.ran_traitshame <= 24) {
                    html('Exhibitionist<br>');
                  }
                  text('  ');
                  if (s.ran_traitextro >= 75) {
                    html('Extroverted<br>');
                  }
                  text('  ');
                  if (s.ran_traitfem >= 1) {
                    html('Feminist<br>');
                  }
                  text('  ');
                  if (s.ran_traitfrigid >= 50) {
                    html('Frigid<br>');
                  }
                  text('  ');
                  if (s.ran_traitin >= 1) {
                    html('Inbred<br>');
                  }
                  text('  ');
                  if (s.ran_traitjaded >= 50) {
                    html('Jaded<br>');
                  }
                  text('  ');
                  if (s.ran_traitjester >= 51) {
                    html('Jester<br>');
                  }
                  text('  ');
                  if (s.ran_traitpure <= 24) {
                    html('Malevolent<br>');
                  }
                  text(' ');
                  if (s.ran_traitman >= 30) {
                    html('Manhunter<br>');
                  }
                  text(' ');
                  if (s.ran_traitmat >= 51) {
                    html('Materialistic<br>');
                  }
                  text('  ');
                  if (s.ran_traitmental >= 50) {
                    html('Mentally challenged<br>');
                  }
                  text(' ');
                  if (s.ran_traitbreed >= 1) {
                    html("Mother's call<br>");
                  }
                  text(' ');
                  if (s.ran_traitacti >= 1) {
                    html('Nature lover<br>');
                  }
                  text('  ');
                  if (s.ran_traitnerd >= 75) {
                    html('Nerd<br>');
                  }
                  text('  ');
                  if (s.ran_traitnobi >= 50) {
                    html('Nobility<br>');
                  }
                  text('  ');
                  if (s.ran_traitnymfo >= 51) {
                    html('Nymphomaniac<br>');
                  }
                  text('  ');
                  if (s.ran_traitoralfix >= 51) {
                    html('Oral fixation<br>');
                  }
                  text('  ');
                  if (s.ran_traitaggro <= 24) {
                    html('Pacifist<br>');
                  }
                  text('  ');
                  if (s.ran_traitpain >= 75) {
                    html('Painbound<br>');
                  }
                  text('  ');
                  if (s.ran_traitperv >= 51) {
                    html('Perverted<br>');
                  }
                  text('  ');
                  if (s.ran_traitextro <= 24) {
                    html('Shy<br>');
                  }
                  text('  ');
                  if (s.ran_traitsize >= 1) {
                    html('Size queen<br>');
                  }
                  text('  ');
                  if (s.ran_traitstarlet >= 51) {
                    html('Starlet<br>');
                  }
                  text('  ');
                  if (s.ran_traitperf <= 24) {
                    html('Sloppy<br>');
                  }
                  text('  ');
                  if (s.ran_traitperf >= 90) {
                    html('Perfectionist<br>');
                  }
                  text('  ');
                  if (s.ran_traitpure >= 75) {
                    html('Pure<br>');
                  }
                  text(' ');
                  if (s.ran_traitsu >= 75) {
                    html('Superficial<br>');
                  }
                  text('  ');
                  if (s.ran_traitscav >= 51) {
                    html('Scavenger<br>');
                  }
                  text('  ');
                  if (s.ran_traitshame >= 75) {
                    html('Shamefast<br>');
                  }
                  text('  ');
                  if (s.ran_traitsub >= 50) {
                    html('Submissive<br>');
                  }
                  text(' ');
                  if (s.ran_traitsweet >= 75) {
                    html('Sweet-tooth<br>');
                  }
                  text('  ');
                  if (s.ran_traittech >= 51) {
                    html('Techie<br>');
                  }
                  text('  ');
                  if (s.ran_traitstima >= 100) {
                    html('Tendstim allergy<br>');
                  }
                  text('  ');
                  if (s.ran_traittrad >= 75) {
                    html('Traditionalist<br>');
                  }
                  text('  ');
                  if (s.ran_traitun >= 75) {
                    html('Unbreakable<br>');
                  }
                  text('  ');
                  if (s.ran_traitvanilla >= 1) {
                    html('Vanilla<br>');
                  }
                  text('  ');
                  if (s.ran_traitwarrior >= 50) {
                    html('Warrior<br>');
                  }
                  text('  ');
                  if (s.ran_traitweapon >= 1) {
                    html('Weapon speciality<br>');
                  }
                  text('  ');
                  if (s.ran_traitwild >= 51) {
                    html('Wildborn<br>');
                  }
                  text('  ');
                  if (s.ran_traitwork >= 75) {
                    html('Workaholic<br>');
                  }
                  text('  ');
                },
                () => {
                  image(s.imgpath + 'Butt/button_t.png');
                  text(' ');
                },
              );
              text(' ');
            }
          });
          el('div', { class: 'resholdersmall' }, () => {
            if (s.auxp <= 2499) {
              hovertip(
                () => {
                  html(
                    '<center><strong>- Secret details -</strong><br><br>required Slaver experience<br> 2,500+</center>',
                  );
                },
                () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Butt/questionsmall.png');
                  });
                },
              );
            } else {
              hovertip(
                () => {
                  html('<center><strong>- Secret details -</strong></center><br>');
                  if (s.ran_traitgstar >= 51) {
                    html('Is a stage prodigy!<br>');
                  }
                  text(' ');
                  if (s.aback2 === 13 && s.aback9 >= 10) {
                    html('Had a lesbian relationship.<br>');
                  }
                  text(' ');
                  if (s.ran_lesbian >= 25) {
                    html('Lesbian Devotion is 25+.<br>');
                  }
                  text(' ');
                  if (s.aback1 <= 2) {
                    html('Had an abusive father.<br>');
                  }
                  html(' <strong>Taint:</strong> ');
                  show(s.ran_taint, '$ran_taint');
                  html('.<br><strong>Occult skill:</strong> ');
                  show(s.ran_occult, '$ran_occult');
                  text(' ');
                },
                () => {
                  image(s.imgpath + 'Butt/questionsmall.png');
                  text(' ');
                },
              );
              text(' ');
            }
          });
        });
      });
    } else {
      html('<div class="resholdersmall"></div>');
    }
    if (s.auxp === undefined) {
      s.auxp = 0;
    }
    if (s.finau === undefined) {
      s.finau = 0;
    }
    if (s.auxp > 5000) {
      s.auxp = 5000;
    }
    el('div', { class: 'interactbox tex15px' }, () => {
      html('<strong>- SLAVER EXPERIENCE -</strong><br>');
      print(setup.formatNumber(s.auxp));
      html('/5,000 <div class="tex10px"><br></div><strong>- ACQUIRED SLAVES -</strong><br>');
      print(setup.formatNumber(s.finau));
    });
  } else {
    text(' ');
    include('InteractStart');
    text(' ');
  }
}
