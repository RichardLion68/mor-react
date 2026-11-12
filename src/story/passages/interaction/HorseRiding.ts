// Migrated from Twine passage "HorseRiding" (tags: gray no-transition).
import { el, html, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'HorseRiding', tags: ['gray', 'no-transition'] };

export default function p_HorseRiding() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        include('NewLoad');
        text(' ');
        if (s.comesfrom === 9 && s.stopwife !== true) {
          text('  ');
          include('TempLoadActive');
          text(' ');
          include('WifeBack');
          text(' ');
          s.stopwife = true;
          text(' ');
        }
        el('div', { class: 'story' }, () => {
          if (s.stable >= 1 && s.action2 === false) {
            html('<br><br>');
            if (s.stable <= 9) {
              text(' ');
              if (s.state === 0) {
                html('<img src="Pics/AvGen/whitego.png">');
              }
              text(' ');
              if (s.state === 1) {
                html('<img src="Pics/AvGen/whitego.png">');
              }
              text(' ');
            } else {
              text(' ');
              if (s.state === 0) {
                html('<img src="Pics/AvGen/mullergo.png">');
              }
              text(' ');
              if (s.state === 1) {
                html('<img src="Pics/AvGen/mullergo.png">');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action2 === true) {
            html('<div class="headsign">TERMINATE RIDING</div>');
            if (s.action3 === false) {
              text(' ');
              el('strong', {}, () => {
                el('em', {}, () => {
                  text("You're forced to sell your horse and all your gear if you withdraw ");
                  show(s.girlname, '$girlname');
                  html(' from her activity! <br><br> Do you want to continue? ');
                });
              });
              text(' ');
            }
            text(' ');
            if (s.action3 === true) {
              text(' ');
              if (s.stable <= 9) {
                show(s.girlname, '$girlname');
                html(' is no longer a member of <em>White stables</em>!');
              }
              text(' ');
              if (s.stable >= 10) {
                show(s.girlname, '$girlname');
                html(" is no longer active at <em>Muller's barn!</em>");
              }
              html('<br><br>');
              t.cashret = 0;
              if (s.ownhorse === 1) {
                t.cashret = 500;
              }
              if (s.ownhorse === 2) {
                t.cashret = 900;
              }
              if (s.ownhorse === 3) {
                t.cashret = 2000;
              }
              if (s.ownhorse === 4) {
                t.cashret = 200;
              }
              if (s.ownhorse === 5) {
                t.cashret = 500;
              }
              if (s.stable === 6 || s.stable === 12) {
                t.cashret += 100;
              }
              html('<strong>Cash returned:</strong> ');
              show(t.cashret, '_cashret');
              text(' $ ');
              s.cash += t.cashret;
              text(' ');
              s.stable = 0;
              text(' ');
              s.ownhorse = 0;
              text(' ');
              s.activityblock = 0;
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.stable === 0 && s.action3 === false) {
            html('<div class="headsign">HORSE RIDING</div> You can apply ');
            show(s.girlname, '$girlname');
            html(
              " to one of Ikaanos' riding schools. Participating in horse riding is a great way to reduce stress, raise <b>" +
                "Happiness</b> over time, and increase a slave's <strong>Discipline</strong> and <strong>" +
                'DEXTERITY</strong>. <br><br><strong>White Stables.</strong>' +
                " Sponsored by Whitehaven Academy. Takes great pride in breeding and tending to the Romanov-line of horses - the first equestrians to run on the plains of Irendoria. A riding school with traditions dating back over 200 years. Lies in the northern parts of Whitehaven, close to McOrnal's park. <br>" +
                '<div class="tex10px"><br></div><strong>Muller\'s Barn.</strong>' +
                ' A cheaper alternative to Whitehaven Stables. For children and teenagers whose caretakers are not so well-off. Nestled in a beautiful valley three miles outside Ikaanos, close to Kingsport township. <div class="tex5px">' +
                '<br></div>',
            );
          }
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft' }, () => {
              if (s.stable === 0 && s.action3 === false) {
                el('div', { class: 'ulvendor' }, () => {
                  link('White stables (25$/day)', 'HorseRiding', () => {
                    s.stable = 1;
                    s.event1 = true;
                    s.activityblock = 1;
                  });
                });
                html('<br>');
              }
            });
            el('div', { class: 'vendorright' }, () => {
              if (s.stable === 0 && s.action3 === false) {
                el('div', { class: 'ulvendor' }, () => {
                  link("Muller's barn (5$/day)", 'HorseRiding', () => {
                    s.stable = 10;
                    s.event1 = true;
                    s.activityblock = 2;
                  });
                });
                html('<br>');
              }
            });
          });
        });
        el('div', { class: 'pic' }, () => {
          if (s.stable === 0) {
            text(' ');
            if (s.state === 0) {
              html('<img src="Pics/AvGen/stableno.jpg">');
            }
            text(' ');
            if (s.state === 1) {
              html('<img src="Pics/AvGen/stableno.jpg">');
            }
            text(' ');
          }
          text(' ');
          if (s.stable >= 1) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'talktraitpic' }, () => {
                html('<div class="tex19px"><br></div>');
                if (s.stable >= 1 && s.stable <= 9) {
                  html('<div class="signvendor">WHITE STABLES</div>');
                }
                text(' ');
                if (s.stable >= 10) {
                  html('<div class="signvendor">MULLER\'S BARN</div>');
                }
                html('<br>');
                el('div', { class: 'padd10side' }, () => {
                  el('em', {}, () => {
                    text(' ');
                    include('HorseText');
                    text(' ');
                  });
                });
                el('div', { class: 'undertextbar' }, () => {
                  el('div', { class: 'ul' }, () => {
                    html('<br>');
                    if (s.stable <= 9) {
                      text(' ');
                      if (s.action === 1) {
                        html(' <strong>900$</strong><br>');
                        if (s.cash >= 900) {
                          link('PURCHASE', 'HorseRiding', () => {
                            s.cash -= 900;
                            s.ownhorse = 1;
                            s.action1 = true;
                          });
                        } else {
                          html('<p class="usedpass">Purchase</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.action === 2) {
                        html(' <strong>$1500</strong><br>');
                        if (s.cash >= 1500) {
                          link('Upgrade', 'HorseRiding', () => {
                            s.cash -= 1500;
                            s.ownhorse = 2;
                            s.action1 = true;
                          });
                        } else {
                          html('<p class="usedpass">Upgrade</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.action === 3) {
                        html(' <strong>$2500</strong><br>');
                        if (s.cash >= 2500) {
                          link('Upgrade', 'HorseRiding', () => {
                            s.cash -= 2500;
                            s.ownhorse = 3;
                            s.action1 = true;
                          });
                        } else {
                          html('<p class="usedpass">Upgrade</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.action === 4) {
                        html(' <strong>$200</strong><br>');
                        if (s.cash >= 200) {
                          link('Upgrade gear', 'HorseRiding', () => {
                            s.cash -= 200;
                            s.stable = 6;
                            s.action1 = true;
                          });
                        } else {
                          html('<p class="usedpass">Upgrade gear</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.action === 5) {
                        html(' <strong>$100</strong><br>');
                        if (s.cash >= 100) {
                          link('Buy clothes', 'HorseRiding', () => {
                            s.cash -= 100;
                            s.ownridingcloth += 1;
                            s.action1 = true;
                          });
                        } else {
                          html('<p class="usedpass">Upgrade gear</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.stable >= 10) {
                      text(' ');
                      if (s.action === 1) {
                        html('<br><strong>$500</strong><br>');
                        if (s.cash >= 500) {
                          link('PURCHASE', 'HorseRiding', () => {
                            s.cash -= 500;
                            s.ownhorse = 4;
                            s.action1 = true;
                          });
                        } else {
                          html('<p class="usedpass">Purchase</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.action === 2) {
                        html(' <strong>$1000</strong><br>');
                        if (s.cash >= 1000) {
                          link('Upgrade', 'HorseRiding', () => {
                            s.cash -= 1000;
                            s.ownhorse = 5;
                            s.action1 = true;
                          });
                        } else {
                          html('<p class="usedpass">Upgrade</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.action === 4) {
                        html(' <strong>$200</strong><br>');
                        if (s.cash >= 200) {
                          link('Upgrade gear', 'HorseRiding', () => {
                            s.cash -= 200;
                            s.stable = 12;
                            s.action1 = true;
                          });
                        } else {
                          html('<p class="usedpass">Upgrade gear</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                      if (s.action === 5) {
                        html(' <strong>100$</strong><br>');
                        if (s.cash >= 100) {
                          link('Buy clothes', 'HorseRiding', () => {
                            s.cash -= 100;
                            s.ownridingcloth += 1;
                            s.action1 = true;
                          });
                        } else {
                          html('<p class="usedpass">Upgrade gear</p>');
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    html('<br>');
                  });
                });
              });
              el('div', { class: 'picstats' }, () => {
                html('<div class="signvendor">OPTIONS</div><div class="smalltex"><br></div>');
                if (s.stable <= 9) {
                  text(' ');
                  if (s.ownhorse === 0) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Buy horse ($900)', 'HorseRiding', () => {
                        s.action = 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.ownhorse === 1) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('pure-bred', 'HorseRiding', () => {
                        s.action = 2;
                      });
                    });
                  }
                  text(' ');
                  if (s.ownhorse === 2) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('champion', 'HorseRiding', () => {
                        s.action = 3;
                      });
                    });
                  }
                  text(' ');
                  if (s.ownhorse === 3) {
                    html('<p class="ulvendorown">champion</p>');
                  }
                  text(' ');
                  if (s.ownhorse === 0 || s.stable === 6) {
                    html('<p class="ulvendorown">Upgrade gear</p>');
                  }
                  text(' ');
                  if (s.stable <= 5 && s.ownhorse >= 1) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Upgrade gear', 'HorseRiding', () => {
                        s.action = 4;
                      });
                    });
                  }
                  text('  ');
                }
                text(' ');
                if (s.stable >= 10) {
                  text(' ');
                  if (s.ownhorse === 0) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Buy horse ($500)', 'HorseRiding', () => {
                        s.action = 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.ownhorse === 4) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Thoroughbred', 'HorseRiding', () => {
                        s.action = 2;
                      });
                    });
                  }
                  text(' ');
                  if (s.ownhorse === 5) {
                    html('<p class="ulvendorown">Thoroughbred</p>');
                  }
                  text(' ');
                  if (s.ownhorse === 0 || s.stable === 12) {
                    html('<p class="ulvendorown">Upgrade gear</p>');
                  }
                  text(' ');
                  if (s.stable <= 10 && s.ownhorse >= 4) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Upgrade gear', 'HorseRiding', () => {
                        s.action = 4;
                      });
                    });
                  }
                  text('  ');
                }
                html('<br>');
                el('center', {}, () => {
                  html('<strong>Horse:</strong> ');
                  el('em', {}, () => {
                    if (s.ownhorse === 0) {
                      text('Rental');
                    }
                    if (s.ownhorse === 1 || s.ownhorse === 4) {
                      text('Standard');
                    }
                    if (s.ownhorse === 2) {
                      text('Pure-bred');
                    }
                    if (s.ownhorse === 3) {
                      html('<div class="green">Champion</div>');
                    }
                    if (s.ownhorse === 5) {
                      text('Thoroughbred');
                    }
                    text(' ');
                  });
                  html('<br><strong>Equipment:</strong> ');
                  el('em', {}, () => {
                    if (s.stable === 1 || s.stable === 10) {
                      text('Standard');
                    } else {
                      html('<div class="green">Pristine</div>');
                    }
                  });
                });
                html('<br><br><center><strong>YIELDS AND BONUSES</strong></center><div class="tex8px"><br></div>');
                t.stablehappy = 0;
                t.stabledici = 0;
                t.stablecred = 0;
                if (s.ownhorse === 1) {
                  text(' ');
                  t.stablehappy += 10;
                  text(' ');
                  t.stabledici += 5;
                  text(' ');
                  t.stablecred += 1;
                  text(' ');
                }
                if (s.ownhorse === 2) {
                  text(' ');
                  t.stablehappy += 20;
                  text(' ');
                  t.stablecred += 2;
                  text(' ');
                  t.stabledici += 10;
                  text(' ');
                }
                if (s.ownhorse === 3) {
                  text(' ');
                  t.stablehappy += 45;
                  text(' ');
                  t.stabledici += 15;
                  text(' ');
                  t.stablecred += 4;
                  text(' ');
                }
                if (s.ownhorse === 4) {
                  text(' ');
                  t.stablehappy += 8;
                  text(' ');
                  t.stabledici += 5;
                  text(' ');
                  t.stablecred += 0;
                  text(' ');
                }
                if (s.ownhorse === 5) {
                  text(' ');
                  t.stablehappy += 25;
                  text(' ');
                  t.stabledici += 10;
                  text(' ');
                  t.stablecred += 2;
                  text(' ');
                }
                if (s.stable >= 1 && s.stable <= 9) {
                  text(' ');
                  t.stablecred += 1;
                  text(' ');
                  t.stablehappy += 10;
                  text(' ');
                  t.stabledici += 5;
                  text(' ');
                  if (s.stable === 6) {
                    text(' ');
                    t.stablecred += 1;
                    text(' ');
                    t.stablehappy += 5;
                    text(' ');
                  }
                  text(' ');
                }
                if (s.stable >= 10) {
                  text(' ');
                  t.stablehappy += 10;
                  text(' ');
                  if (s.stable >= 12) {
                    text(' ');
                    t.stablecred += 1;
                    text(' ');
                    t.stablehappy += 5;
                    text(' ');
                  }
                  text(' ');
                }
                el('div', { class: 'padd80left' }, () => {
                  el('div', { class: 'padd30left' }, () => {
                    html('<strong>Happiness:</strong> ');
                    show(t.stablehappy, '_stablehappy');
                    html('%<br><strong>Discipline:</strong> +');
                    show(t.stabledici, '_stabledici');
                    html('%<br><strong>Influence:</strong> +');
                    show(t.stablecred, '_stablecred');
                    html('/day<br>');
                  });
                });
              });
            });
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.stable >= 1 && s.action2 === false) {
              text(' ');
              link('Withdraw girl', 'HorseRiding', () => {
                s.action2 = true;
              });
              html('<p class="usedpass">Change stable</p>');
            }
            text(' ');
            if (s.action2 === true && s.action3 === false) {
              link('Continue', 'HorseRiding', () => {
                s.action3 = true;
                s.action2 = true;
              });
              s.action2 = false;
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            link('Return', 'Interact', () => {
              s.event1b = false;
            });
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
      });
    });
  });
}
