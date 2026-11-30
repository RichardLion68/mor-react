// Migrated from Twine passage "RaanaGarrison" (tags: nobr gray).
import { action, el, goto, html, image, link, passage, popup, print, s, setup, text } from '../../api';

export const meta = { name: 'RaanaGarrison', tags: ['nobr', 'gray'] };

export default function p_RaanaGarrison() {
  if (setup.raanaExpandedEnabledV1677('garrison')) {
    text(' ');
    setup.raanaNeighborEnsureV1600();
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row raana-garrison-layout-v1673' }, () => {
          el('div', { class: 'raana-garrison-left-v1673' }, () => {
            el('div', { class: 'raana-garrison-body-v1674' }, () => {
              html('<center><h3>- REDHAVEN GARRISON -</h3></center><hr>');
              if (setup.raanaGarrisonAvailableV1643() !== true) {
                html(
                  ' The neighboring property cannot be developed until the Urban Titans occupying it have been defeated.<br>' +
                    '<br>',
                );
              } else if (setup.raanaGarrisonRenovatedV1643() === true) {
                text(' ');
                if (passage() === 'RaanaGarrison') {
                  html(
                    '<div class="raana-garrison-scene-v1674">' +
                      'The former merchant residence has settled into a new rhythm. Footsteps sound across the tiled entrance hall, and fresh timber mingles with the smell of stone and lamp oil. Beyond the archway, narrow passages lead into the rooms reclaimed from the Titans.</div>',
                  );
                  link('Dormitories', 'RaanaGarrisonDormitories');
                  html('<br>');
                  link('Training Yard', 'RaanaGarrisonYardRoom');
                  html('<br>');
                  link('Infirmary', 'RaanaGarrisonInfirmaryRoom');
                  html('<br>');
                  link('Commander Quarters', 'RaanaGarrisonCommanderRoom');
                  html('<br>');
                  link('Garrison Walls', 'RaanaGarrisonWalls');
                  html('<br>');
                  link('Lighthouse', 'RaanaGarrisonLighthouse');
                  html('<br>');
                  link('Basement', 'RaanaGarrisonBasement');
                  html('<br><br><br><br>');
                } else if (passage() === 'RaanaGarrisonDormitories') {
                  setup.raanaGarrisonEnsureSlotsV1645();
                  html(
                    '<div class="raana-garrison-scene-v1674">' +
                      'A narrow passage opens onto a long line of sleeping quarters. Clean linen and oil lamps soften the old merchant-house austerity; at the far end, closed doors lead into wings not yet prepared for occupation. As the garrison grows, more rooms can be made ready.</div>' +
                      '<strong>Prepared wings:</strong> ',
                  );
                  print(setup.raanaGarrisonDormLevelV1645());
                  html(' / 3. <br><br>');
                  if (setup.raanaGarrisonDormLevelV1645() >= 1) {
                    html(' <span class="green">Wing I is ready.</span><br>');
                  }
                  text(' ');
                  if (setup.raanaGarrisonDormLevelV1645() >= 2) {
                    html(' <span class="green">Wing II is ready.</span><br>');
                  }
                  text(' ');
                  if (setup.raanaGarrisonDormLevelV1645() >= 3) {
                    html(' <span class="green">Wing III is ready.</span><br>');
                  }
                  html('<br>');
                  if (setup.raanaGarrisonDormLevelV1645() === 0) {
                    text(' ');
                    if (setup.raanaGarrisonCanBuyDormV1645(1)) {
                      text(' ');
                      action('Build Dormitory I ($100,000)', () => {
                        setup.raanaGarrisonBuyDormV1645(1);
                        goto('RaanaGarrisonDormitories');
                      });
                      text(' ');
                    } else {
                      html('<span class="opac">Build Dormitory I ($100,000) — insufficient funds</span>');
                    }
                    text(' ');
                  } else if (setup.raanaGarrisonDormLevelV1645() === 1) {
                    text(' ');
                    if (setup.raanaGarrisonCanBuyDormV1645(2)) {
                      text(' ');
                      action('Build Dormitory II ($250,000)', () => {
                        setup.raanaGarrisonBuyDormV1645(2);
                        goto('RaanaGarrisonDormitories');
                      });
                      text(' ');
                    } else {
                      html('<span class="opac">Build Dormitory II ($250,000) — insufficient funds</span>');
                    }
                    text(' ');
                  } else if (setup.raanaGarrisonDormLevelV1645() === 2) {
                    text(' ');
                    if (setup.raanaGarrisonCanBuyDormV1645(3)) {
                      text(' ');
                      action('Build Dormitory III ($500,000)', () => {
                        setup.raanaGarrisonBuyDormV1645(3);
                        goto('RaanaGarrisonDormitories');
                      });
                      text(' ');
                    } else {
                      html('<span class="opac">Build Dormitory III ($500,000) — insufficient funds</span>');
                    }
                    text(' ');
                  } else {
                    html('<span class="green">All three dormitories completed.</span>');
                  }
                  html('<br><br>');
                } else if (passage() === 'RaanaGarrisonYardRoom') {
                  html(
                    '<div class="raana-garrison-scene-v1674">' +
                      "The courtyard lies beyond a row of soot-dark archways. Wooden targets, worn training posts and a strip of beaten earth mark out the space where the garrison's recruits gather. Shouts and footsteps carry between the surrounding walls.</div>" +
                      '<strong>Training Yard</strong><br>',
                  );
                  if (setup.raanaGarrisonYardBuiltV1646() === true) {
                    html(' <span class="green">Constructed</span> &nbsp; ');
                    link('Manage educators and students', 'RaanaGarrisonYard');
                    text(' ');
                  } else if (setup.raanaGarrisonYardCanBuyV1646() === true) {
                    text(' ');
                    action('Build Training Yard ($500,000)', () => {
                      setup.raanaGarrisonYardBuyV1646();
                      goto('RaanaGarrisonYardRoom');
                    });
                    text(' ');
                  } else {
                    html('<span class="opac">Build Training Yard ($500,000) — insufficient funds</span>');
                  }
                  html('<br><br>');
                } else if (passage() === 'RaanaGarrisonInfirmaryRoom') {
                  html(
                    '<div class="raana-garrison-scene-v1674">' +
                      'Beyond a heavy inner door, light falls across a room of narrow cots and cabinets. The sharp scent of antiseptic has almost driven out the old smell of damp plaster. Fresh bandages lie folded beside the instruments.</div>' +
                      '<strong>Infirmary</strong><br>',
                  );
                  if (setup.raanaGarrisonInfirmaryBuiltV1648() === true) {
                    html(' <span class="green">Constructed</span> &nbsp; ');
                    link('Manage medics and supplies', 'RaanaGarrisonInfirmary');
                    text(' ');
                  } else if (setup.raanaGarrisonInfirmaryCanBuyV1648() === true) {
                    text(' ');
                    action('Build Infirmary ($500,000)', () => {
                      setup.raanaGarrisonInfirmaryBuyV1648();
                      goto('RaanaGarrisonInfirmaryRoom');
                    });
                    text(' ');
                  } else {
                    html('<span class="opac">Build Infirmary ($500,000) — insufficient funds</span>');
                  }
                  html('<br><br>');
                } else if (passage() === 'RaanaGarrisonWalls') {
                  html(
                    '<div class="raana-garrison-scene-v1674">' +
                      "The house's outer masonry still bears the scars of the occupation. Between the old brickwork and the newer stone, the guards have cleared a narrow patrol path. Piles of dressed stone wait beside the unfinished sections.</div>" +
                      '<strong>Fortifications:</strong> ',
                  );
                  print(setup.raanaGarrisonWallsLevelV1651());
                  text(' / 3.  ');
                  if (setup.raanaGarrisonWallsLevelV1651() === 0) {
                    text(' ');
                    if (setup.raanaGarrisonCanBuyWallV1651(1)) {
                      text(' ');
                      action('Reinforce the walls ($250,000)', () => {
                        setup.raanaGarrisonBuyWallV1651(1);
                        goto('RaanaGarrisonWalls');
                      });
                      text(' ');
                    } else {
                      html('<span class="opac">Reinforce the walls ($250,000) — insufficient funds</span>');
                    }
                    text(' ');
                  } else if (setup.raanaGarrisonWallsLevelV1651() === 1) {
                    text(' ');
                    if (setup.raanaGarrisonCanBuyWallV1651(2)) {
                      text(' ');
                      action('Strengthen the outer wall ($500,000)', () => {
                        setup.raanaGarrisonBuyWallV1651(2);
                        goto('RaanaGarrisonWalls');
                      });
                      text(' ');
                    } else {
                      html('<span class="opac">Strengthen the outer wall ($500,000) — insufficient funds</span>');
                    }
                    text(' ');
                  } else if (setup.raanaGarrisonWallsLevelV1651() === 2) {
                    text(' ');
                    if (setup.raanaGarrisonCanBuyWallV1651(3)) {
                      text(' ');
                      action('Complete the fortifications ($750,000)', () => {
                        setup.raanaGarrisonBuyWallV1651(3);
                        goto('RaanaGarrisonWalls');
                      });
                      text(' ');
                    } else {
                      html('<span class="opac">Complete the fortifications ($750,000) — insufficient funds</span>');
                    }
                    text(' ');
                  } else {
                    html('<span class="green">The walls are fully reinforced.</span>');
                  }
                  html('<br><br>');
                } else if (passage() === 'RaanaGarrisonLighthouse') {
                  html(
                    '<div class="raana-garrison-scene-v1674">' +
                      'At the edge of the grounds, a stairway rises toward a weather-beaten tower. Wind whistles through the upper windows, and the rooftops of Redhaven can be seen beyond the parapet. The lantern chamber stands above the whole district.</div>' +
                      '<strong>Lighthouse</strong> ',
                  );
                  el('span', { class: 'raana-garrison-info-v1674' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/question.png');
                      },
                      () => {
                        popup('RaanaGarrisonLighthouseInfoV1674');
                      },
                    );
                  });
                  html('<br>');
                  if (setup.raanaGarrisonLighthouseBuiltV1652() !== true) {
                    html('Not built.<br>');
                    if (setup.raanaGarrisonLighthouseCanBuildV1652() === true) {
                      text(' ');
                      action('Build Lighthouse ($2,000,000)', () => {
                        setup.raanaGarrisonLighthouseBuildV1652();
                        goto('RaanaGarrisonLighthouse');
                      });
                      text(' ');
                    } else {
                      html('<span class="opac">Build Lighthouse ($2,000,000) — insufficient funds</span>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (setup.raanaGarrisonLighthouseOnV1652() === true) {
                      html(' <span class="green">ON</span> — ');
                      action('Turn OFF', () => {
                        setup.raanaGarrisonLighthouseToggleV1652();
                        goto('RaanaGarrisonLighthouse');
                      });
                      text(' ');
                    } else {
                      html(' <span class="opac">OFF</span> — ');
                      action('Turn ON', () => {
                        setup.raanaGarrisonLighthouseToggleV1652();
                        goto('RaanaGarrisonLighthouse');
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                  html('<br><br><br>');
                } else if (passage() === 'RaanaGarrisonCommanderRoom') {
                  html(
                    '<div class="raana-garrison-scene-v1674">' +
                      "A wide landing leads to the former owner's private rooms. A broad desk overlooks the courtyard, and the walls are lined with shelves, maps and iron-bound chests. The chamber is quiet enough for the garrison's most difficult decisions.</div>" +
                      '<strong>Commander Quarters</strong> ',
                  );
                  el('span', { class: 'raana-garrison-info-v1674' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/question.png');
                      },
                      () => {
                        popup('RaanaGarrisonCommanderInfoV1674');
                      },
                    );
                  });
                  html('<br>');
                  if (setup.raanaCommanderQuartersBuiltV1653() === true) {
                    html(' <span class="green">Constructed</span> &nbsp; ');
                    link('Manage Commander', 'RaanaCommander');
                    text(' ');
                  } else if (setup.raanaCommanderCanBuildV1653() === true) {
                    text(' ');
                    action('Build Commander Quarters ($350,000)', () => {
                      setup.raanaCommanderBuildV1653();
                      goto('RaanaGarrisonCommanderRoom');
                    });
                    text(' ');
                  } else {
                    html('<span class="opac">Build Commander Quarters ($350,000) — insufficient funds</span>');
                  }
                  html('<br><br>');
                } else if (passage() === 'RaanaGarrisonBasement') {
                  html(
                    '<div class="raana-garrison-scene-v1674">' +
                      'The stone stairs descend into still, cool air. Heavy beams cross the low ceiling, and dust settles on the empty shelves and crates that the Titans left behind. A few doors remain barred, their locks rusted with age.</div>' +
                      'There is little more to explore here for now.<br><br>',
                  );
                } else {
                  link('Return to Garrison entrance', 'RaanaGarrison');
                  html('<br><br>');
                }
                text(' ');
              } else {
                html(
                  '<div class="raana-garrison-scene-v1674">' +
                    'The former merchant residence stands hollow behind a broken gate. Torn shutters scrape against the stone, and rainwater has stained the ruined hall. With enough work, its rooms and surrounding grounds could be reclaimed for your people.</div>' +
                    '<strong>Renovation cost:</strong> $250,000<br><strong>Available cash:</strong> $',
                );
                print(setup.formatNumber(s.cash));
                html('<br><br>');
                if (setup.raanaGarrisonCanRenovateV1643() === true) {
                  text(' ');
                  action('Renovate the garrison ($250,000)', () => {
                    text(' ');
                    setup.raanaGarrisonRenovateV1643();
                    goto('RaanaGarrison');
                    text(' ');
                  });
                  text(' ');
                } else {
                  html('<span class="opac">Renovate the garrison ($250,000) — insufficient funds</span>');
                }
                html('<br><br>');
              }
              text(' ');
              if (passage() !== 'RaanaGarrison') {
                text(' ');
                link('Return to Garrison entrance', 'RaanaGarrison');
                text(' ');
              } else {
                text(' ');
                if (s.raanaGarrisonReturn === 'House') {
                  link('Return to House', 'House');
                  text(' ');
                } else if (s.raanaGarrisonReturn === 'Factions') {
                  link('Return to House overview', 'Factions');
                  text(' ');
                } else {
                  link('Return to Redhaven', 'Red');
                }
                text(' ');
              }
            });
          });
          el('div', { class: 'raana-garrison-right-v1673' }, () => {
            if (passage() === 'RaanaGarrison') {
              if (setup.raanaGarrisonRenovatedV1643() === true) {
                html('<img src="Mods/HouseWars/titan/entrance.png">');
              } else {
                html('<img src="Mods/HouseWars/titan/garrison_renovation_offer.png">');
              }
              text(' ');
            } else if (passage() === 'RaanaGarrisonDormitories') {
              html('<img src="Mods/HouseWars/titan/dormitories.png"> ');
            } else if (passage() === 'RaanaGarrisonYardRoom') {
              html('<img src="Mods/HouseWars/titan/training_yard.png"> ');
            } else if (passage() === 'RaanaGarrisonInfirmaryRoom') {
              html('<img src="Mods/HouseWars/titan/infirmary.png"> ');
            } else if (passage() === 'RaanaGarrisonWalls') {
              html('<img src="Mods/HouseWars/titan/walls.png"> ');
            } else if (passage() === 'RaanaGarrisonLighthouse') {
              html('<img src="Mods/HouseWars/titan/lighthouse.png"> ');
            } else if (passage() === 'RaanaGarrisonCommanderRoom') {
              html('<img src="Mods/HouseWars/titan/commander_quarters.png"> ');
            } else if (passage() === 'RaanaGarrisonBasement') {
              html('<img src="Mods/HouseWars/titan/cell.png"> ');
            } else {
              html('<img src="Mods/HouseWars/titan/entrance.png">');
            }
          });
        });
      });
    });
    text(' ');
  }
}
