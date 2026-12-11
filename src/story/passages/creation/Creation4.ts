// Migrated from Twine passage "Creation4" (tags: gray).
import { action, el, html, image, link, popup, s, show, t, text, timed } from '../../api';

export const meta = { name: 'Creation4', tags: ['gray'] };

export default function p_Creation4() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      el('div', { class: 'intropics' }, () => {
        image(s.imgpath + 'rough.png');
      });
      el('div', { class: 'bottomtext' }, () => {
        el('b', {}, () => {
          html('<br>');
          timed('2s', () => {
            el('div', { class: 'fade-in2s' }, () => {
              if (s.background <= 99) {
                text('  ');
                if (s.cre === 1) {
                  text(
                    " It's been a tough couple of years after you got out. The Skyguard have their eyes on you all the time and work's been really poor. You've been forced to sleep in tents and abandoned houses, experiencing what true destitution feels like. ",
                  );
                }
                text(' ');
                if (s.cre === 2) {
                  text(
                    " It's been tough since the war took away a chunk of your leg. And there's no gratitude from The Republic at all – they just left you like a rusty, malfunctioning mortar out there in the jungles.  ",
                  );
                }
                text(' ');
                if (s.cre === 3) {
                  text(
                    " You've been socially and economically impoverished by that asshole from the Mastersphere and his goons seem to know exactly where you are all the time. It's been a challenging period, to put it mildly. ",
                  );
                }
                text(' ');
                if (s.cre === 4) {
                  text(
                    " It seems you left your luck out there in the jungles. Your leg's constantly hurting and it's been hard getting new jobs lately. Sometimes you feel like you'd be better off in the belly of that terrible monster who devoured your party.  ",
                  );
                }
                text(' ');
                if (s.cre === 5) {
                  text(
                    " It's been tough since your business went bankrupt. No one trusts you and there are very few opportunities for a guy that has failure written on his forehead. You're also out of money, and you seemed to be out of luck as well. ",
                  );
                }
                text(' ');
                if (s.cre === 6) {
                  text(
                    " The last couple of years have been tough. Living like a cockroach in a small apartment, counting every dollar. It's not a life. And it was just a week ago since you trudged the boardwalks of Redhaven, pondering about life on the other side. ",
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (s.back_doc >= 3) {
                  text(
                    " For the last couple of years, you've started contemplating more about life's meaning while trudging through the endless shifts at Ikaanos' medical facilities. Work has been overwhelming and you've never had the time to properly stabilize yourself.  ",
                  );
                } else if (s.back_hunt >= 3) {
                  text(
                    " The life as a hunter has been a free and adventurous experience but you've recently contemplated on how things would've been if you'd chosen another path; almost begging fate for a chance to experience both sides in an effort to clear all lingering doubts.   ",
                  );
                } else if (s.back_sold >= 3) {
                  text(
                    " The life as a soldier has been an adventurous experience but there is one big thing that's missing. You've not had any chance to settle down, contemplate on your life or ponder about your future legacy. It's been something that has bothered you lately. ",
                  );
                } else if (s.back_aca >= 3) {
                  text(' ');
                  if (s.bookname === undefined) {
                    s.bookname = 'Hazorian Culture';
                  }
                  text(
                    ' You\'ve had a good career as a professor for the last couple of years, scoring several acknowledgements, especially for your published book "',
                  );
                  show(s.bookname, '$bookname');
                  text(
                    "\". There's always been something missing, however, and you've lately felt terribly rootless.  ",
                  );
                } else if (s.back_slave >= 3) {
                  text(
                    " You've lived an interesting life as a slaver – delving deep into the mire of the human consciousness. Your current card, Adora Sanor, has been the greatest catch ever but she's also aroused ideas about settling down and starting a family.  ",
                  );
                } else if (s.back_bus >= 3) {
                  text(
                    " Your life as an entrepreneur has been tremendously rewarding and you've gathered several valuable skills during the past years. One thing has stopped you from really expanding, however; a place of your own with enough space to build a workshop. ",
                  );
                } else if (s.back_spy >= 3) {
                  text(
                    " You've spent the last years collecting secrets and keeping the people who bring them to you alive. It paid well, but you've never had a place where nobody could listen at the door. ",
                  );
                } else {
                  text(
                    " You've lived a rather vagrant life for the last couple of years, experiencing both adventures and long, dull moments in various houses and forest groves in and around Ikaanos. It's been a refreshing experience but also very rootless and dangerous. ",
                  );
                }
                html(
                  '<br><div class="tex10px"><br></div>' +
                    ' Then suddenly, out of the blue, your older brother, whom you haven’t seen for a very long time, transferred the old family house in <em>' +
                    'Redhaven</em>' +
                    ' over to you. Why he did it, and what happened to him, is still a mystery but this felt like an excellent opportunity  ',
                );
                if (s.back_bus === 3) {
                  text(' to finally start building your business empire. ');
                } else if (s.back_slave >= 3) {
                  text(' for you and Adora to carve out a nice place in Ikaanos.  ');
                } else {
                  text(' to move on with your life.  ');
                }
                text(' So, you decided to move in just a couple of days ago. ');
                t.newstart = true;
                text(' ');
              }
              text(' ');
              if (s.background === 101) {
                text(
                  "You've spent the last couple of years bedding beautiful women, travelling as a companion to wealthy noblemen and earning your upkeep by just being you – a tremendously nice and ingratiating dude.",
                );
              }
              text(' ');
              if (s.background === 102) {
                text(
                  "For the past ten years, you've completely dedicated yourself to the service of The Academy and the holy mission to conserve and spread knowledge in what might be the last bastion of humanity.",
                );
              }
              text(' ');
              if (s.background === 103) {
                text(
                  "It's been tough, but you're very close to a state you've chased for well over a decade; training your body and mind to complete perfection, with the goal set on at least one day transfer your genes to an offspring.",
                );
              }
              text(' ');
              if (s.background === 104) {
                text(
                  "For the past ten years, you've made a name for yourself among Ikaanos' fighting factions, either as a tremendously skilled mercenary or as a deadly duelist that no one has yet defeated in combat.",
                );
              }
              text(' ');
              if (s.background === 105) {
                text(
                  'After years of hard work and risky investments, you can finally present yourself with the same pride as a man of noble birth – Mr. ',
                );
                show(s.pcLastName, '$pcLastName');
                text(', millionaire, Ikaaanian businessman and a respected member of the community. ');
              }
              text(' ');
              if (s.background === 106) {
                text(
                  "You feel like one of those bad examples people talk about when warning their friends about what might happen if you screw everything up. Because that's you. ",
                );
                show(s.pcFirstName, '$pcFirstName');
                text(" – Ikaanos' most unfortunate freeman.");
              }
            });
          });
          html('<div class="tex10px"><br></div>');
          timed('4s', () => {
            el('div', { class: 'fade-in2s' }, () => {
              if (t.newstart === undefined) {
                text(' ');
                if (s.background <= 99 || s.background === 106) {
                  html(
                    ' Then suddenly, out of the blue, your older brother, whom you haven’t seen for years, left you his rundown house in <em>' +
                      'Redhaven district</em>' +
                      ', along with everything in it. You understood that turning down an opportunity like this would not be wise for a man in your situation.  So, you decided to move in. ',
                  );
                } else {
                  text(
                    " Inheriting your older brother's mansion in Redhaven came as a surprise, but also as an excellent opportunity to stabilize yourself after pursuing your own fortunes in Ikaanos. It's been long since you last saw him – so the sudden surge of generosity was completely unexpected.  ",
                  );
                }
                html('<br><div class="tex10px"><br></div>');
              } else {
                text(' ');
              }
              text(' Your brother also provided a letter of recommendation for joining the prestigious ');
              action('Kymanto Syndicate', () => {
                s.history = 18;
                popup('History');
              });
              text(
                ". Membership would grant you many advantages, such as buying servants outside Crystal Hill's slave auctions, a welcoming jolt of influence and ",
              );
              if (s.background <= 99 || s.background === 106) {
                text('well-paid assignments that could pull you out from your current state of destitution');
              } else {
                text(' an interesting adventure that could give your life some additional stimulation');
              }
              html(
                '. But the choice is yours. Check out this <em>Kymanto Syndicate</em>' +
                  " and investigate your brother's mysterious past, or ",
              );
              if (s.background <= 99 || s.background === 106 || s.gaggaas === true) {
                text("go out and explore the planet as a freelance adventurer that'll build his own fortune");
              } else {
                text("start building your new future from what's left of your family's legacy");
              }
              text('. ');
            });
          });
          html('<div class="tex7px"><br></div>');
        });
        el('div', { class: 'lowbottom4 ulvendor' }, () => {
          timed('6s', () => {
            el('div', { class: 'row' }, () => {
              link('Start (Tutorial)', 'TutHome', () => {
                s.tut = 1;
              });
              text(' ');
              link('START', 'Home', () => {
                s.tut = 0;
              });
            });
          });
        });
      });
    });
  });
}
