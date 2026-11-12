// Migrated from Twine passage "ChgDirect" (tags: no-transition gray nobr).
import { el, html, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'ChgDirect', tags: ['no-transition', 'gray', 'nobr'] };

export default function p_ChgDirect() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          s.descroll = random(1, 4);
          text(' ');
          s.descroll2 = random(1, 4);
          text(' ');
          s.descroll3 = random(1, 9);
          text(' ');
          s.descroll4 = random(1, 5);
          text(' ');
          s.penetratepussy = false;
          text(' ');
          s.penetrateanal = false;
          text(' ');
          if (s.girlid === 13 && s.scarefactor <= 2 && s.masterlove >= 10 && s.likesadist <= 9) {
            t.specialok = true;
          }
          text(' ');
          if (s.action8 === false) {
            include('Currentfeelingengine');
          }
          text(' ');
          if (s.action8 === true) {
            include('PersuadeEngine');
          }
          html('<div class="headsign">CHANGE POSITION</div>');
          include('Libido');
          text(' ');
          if (s.action8 === false) {
            text(' ');
            if (s.gotopussy === true && s.virgin === true) {
              text(' There is something very special about ');
              show(s.girlname, '$girlname');
              text('… ');
            }
            text(' ');
            if (s.gotoanal === true && s.analvirgin === true) {
              text(' There is something special about ');
              show(s.girlnames, '$girlnames');
              text(' ass…  ');
            }
            text(' ');
            if (s.like === false) {
              text(' ');
              if (s.gotooral === true) {
                text(' ');
                if (s.descroll2 === 1) {
                  show(s.girlname, '$girlname');
                  text(" doesn't seem very aroused at the thought of taking your cock in her mouth.");
                }
                text(' ');
                if (s.descroll2 === 2) {
                  show(s.girlname, '$girlname');
                  text(' frowns at the thought of taking your cock in her mouth.');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  show(s.girlname, '$girlname');
                  text(' is not interested in having oral sex right now.');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text('Going by the expression on ');
                  show(s.girlnames, '$girlnames');
                  text(' face, oral sex is not something she’s feeling up to right now.');
                }
                html('<br><br>');
              }
              text(' ');
              if (s.gotoanal === true && s.analvirgin === false) {
                text(' ');
                if (s.descroll === 1) {
                  show(s.girlname, '$girlname');
                  text(' is not interested in having anal sex right now.');
                }
                text(' ');
                if (s.descroll === 2) {
                  show(s.girlname, '$girlname');
                  text(
                    ' doesn’t seem particularly interested in having her butt fucked right now – at least going by her facial expressions.',
                  );
                }
                text(' ');
                if (s.descroll === 3) {
                  show(s.girlname, '$girlname');
                  text(' doesn’t seem particularly happy about the thought of having you inside her butt.');
                }
                text(' ');
                if (s.descroll === 4) {
                  show(s.girlname, '$girlname');
                  text(' immediately grows stiff as you express your wish to fuck her anally. ');
                }
                html('<br><br>');
              }
              text(' ');
              if (s.gotopussy === true && s.virgin === false) {
                text(' ');
                if (s.descroll === 1) {
                  text('As you express your wish to change position, ');
                  show(s.girlname, '$girlname');
                  text(' makes it obvious that she’s not interested in vaginal sex right now.');
                }
                text(' ');
                if (s.descroll === 2) {
                  show(s.girlname, '$girlname');
                  text(' frowns at the thought of having your cock inside her pussy.');
                }
                text(' ');
                if (s.descroll === 3) {
                  show(s.girlname, '$girlname');
                  text(' doesn’t seem particularly interested in having vaginal sex right now.');
                }
                text(' ');
                if (s.descroll === 4) {
                  show(s.girlname, '$girlname');
                  text(' stiffens up and seems reluctant to your idea.');
                }
                html('<br><br>');
              }
              text(' ');
              if (s.willpower <= 0 || t.specialok === true) {
                text(' ');
                if (s.gotoanal === true && s.analvirgin === false) {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      'The obedient girl sticks her ass up, however, allowing you to penetrate her despite her obvious dislike for the suggested intercourse.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      'The girl sticks her ass up obediently, however, sending no signals of objections or refusal, despite her obvious reluctance.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      'Your partner makes no physical or verbal resistance whatsoever, though, despite her obvious dislike for what’s about to happen. ',
                    );
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text(
                      "However, as she's your obedient servant, there's not a single thought on objecting or refusing your wish.",
                    );
                  }
                  text(' ');
                  s.pic = 2;
                  text(' ');
                }
                text(' ');
                if (s.gotooral === true) {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      'Despite this, the girl turns around and opens her mouth obediently, making it easy for you to slide your cock all the way inside.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      'Despite this, the girl opens her mouth, making it clear that she’s not going to refuse you in any way. ',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      'Despite this, the girl is obedient enough to know that your word is her law, and she opens her mouth in an almost exaggerated way. In an effort to please you further, she suggestively plays with her tongue in front of your hardon.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text(
                      "She doesn't express any rejections however, and an open, obedient mouth welcomes your cock as you thrust it inside her.",
                    );
                  }
                  text(' ');
                  s.pic = 10;
                  text(' ');
                }
                text(' ');
                if (s.gotopussy === true && s.virgin === false) {
                  text(' ');
                  if (s.descroll === 1) {
                    text('Your obedient ');
                    if (s.wsex >= 1) {
                      text('wife');
                    } else {
                      text('slave');
                    }
                    text(" makes no objections though, despite her obvious unwillingness to what's about to happen.");
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      "However, the girl shows no verbal or physical resistance, and readies herself for what's coming up next.",
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('Despite this, your obedient ');
                    if (s.wsex >= 1) {
                      text('wife');
                    } else {
                      text('slave');
                    }
                    text(
                      " opens her pussy-lips with her fingers in a welcoming gesture, making it clear that she'll not object to what's about to happen.",
                    );
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    html('Despite this, the girl shows her obedience with welcoming words: <br><br>');
                    if (s.descroll2 === 1) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      text(' ');
                      el('em', {}, () => {
                        text('I really want you inside my pussy, ');
                        show(s.callname, '$callname');
                        text(". Fuck it hard with your cock! I… I can't wait for you to fuck me (fake smile).");
                      });
                    }
                    text(' ');
                    if (s.descroll2 === 2) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      text(' ');
                      el('em', {}, () => {
                        if (s.age >= 19) {
                          text('Let my body please you, ');
                          show(s.callname, '$callname');
                          text('.');
                        } else {
                          text('Let my teenage body please you. Do to me what you want, ');
                          show(s.callname, '$callname');
                          text('!');
                        }
                      });
                    }
                    text(' ');
                    if (s.descroll2 === 3) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      text(' ');
                      el('em', {}, () => {
                        text('My… My body is ready to please you, ');
                        show(s.callname, '$callname');
                        text('.');
                      });
                    }
                    text(' ');
                    if (s.descroll2 === 4) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      text(' ');
                      el('em', {}, () => {
                        text('My… My pussy longs for your big, fat cock, ');
                        show(s.callname, '$callname');
                        text(". I'm ready (fake smile).");
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  s.pic = 2;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.willpower >= 1 && s.willpower <= 39 && t.specialok !== true) {
                text(' ');
                if (s.gotoanal === true && s.analvirgin === false) {
                  text(' ');
                  if (s.willpower >= 30) {
                    s.descroll += 1;
                  }
                  text(' ');
                  s.pic = 45;
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      'She tries to show you her reluctance by shaking her head and making noticeable frowns. But the girl’s resistance is futile, and you have no trouble overcoming her mentally.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      'She tries to divert you from your thoughts by expressing pitiful moans but uses no physical means to resist you.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    html(
                      'Her aversion becomes even more obvious when she makes a weak attempt at pleading with you: <br><br>',
                    );
                    if (s.descroll2 === 1) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>Can’t we… Can’t we just do what we did before?</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 2) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>My ass is really sore... Do I… Do I have to?</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 3) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(" <em>(Sigh) Do we really have to? Please, can't we just do what we just did?</em>");
                    }
                    text(' ');
                    if (s.descroll2 === 4) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      text(' ');
                      el('em', {}, () => {
                        text('Please, ');
                        show(s.callname, '$callname');
                        text(', can’t you spare my ass today?');
                      });
                    }
                    html('<br><br>');
                    show(s.girlname, '$girlname');
                    text(' will budge easily if you continue. How do you respond to her plead? ');
                    s.pic = 3;
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    html(
                      'The girl refuses. Not in an aggressive way, but still with a determination that clearly marks her discontent toward your suggestion.  <br>' +
                        '<br>',
                    );
                    if (s.descroll2 === 1) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>I… I don’t want to, okay? Just leave my ass alone, please.</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 2) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>No, please, can’t we just continue with what we did?</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 3) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(
                        ' <em>' +
                          'Ehm, no, I’m too sore to take it in my ass right now. Please, show me some mercy, will you?</em>',
                      );
                    }
                    text(' ');
                    if (s.descroll2 === 4) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>No… I… I don’t want to. Maybe we can try anal another time? Okay?</em>');
                    }
                    text(' ');
                    s.pic = 3;
                    text('  ');
                    s.action8 = true;
                    text(' ');
                    s.cancelact = true;
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.gotooral === true) {
                  text(' ');
                  if (s.willpower >= 30) {
                    s.descroll += 1;
                  }
                  text(' ');
                  s.pic = 10;
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      'The girl tries to show her discomfort but doesn’t resist you physically or verbally. After you’ve given ',
                    );
                    show(s.girlname, '$girlname');
                    text(
                      ' another determined glare, your dominating aura successfully makes her submit and take your shaft in one gulp.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      'The girl makes a weak attempt at steering your cock away, but she submits easily when you refuse to fold to her wish. After a few seconds, ',
                    );
                    show(s.girlname, '$girlname');
                    text(' opens up and lets you slide your shaft inside her mouth.');
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      'The girl’s reluctance is clearly noticeable and she tries a few meek attempts at showing her aversion. Her weak mind quickly folds, however, and ',
                    );
                    show(s.girlname, '$girlname');
                    text(' opens her mouth in a surrendering gesture after a few seconds of hesitation.');
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    html(
                      'The girl seems disgusted and makes it clear that this is not something she’ll accept! <br><br>',
                    );
                    s.descroll2 = random(1, 4);
                    if (s.descroll2 === 1) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(" <em>That thing isn't going in my mouth… Okay?</em>");
                    }
                    text(' ');
                    if (s.descroll2 === 2) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>No, please, can’t we just continue with what we did?</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 3) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>No, please, I don’t want that… thing… in my mouth. Understood?</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 4) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>No… I… I don’t really feel like blowing you right now, okay?.</em>');
                    }
                    text(' ');
                    s.pic = 3;
                    text(' ');
                    s.action8 = true;
                    text(' ');
                    s.cancelact = true;
                    text(' ');
                  }
                  text('  ');
                }
                text(' ');
                if (s.gotopussy === true && s.virgin === false) {
                  text(' ');
                  s.pic = 45;
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      'Despite this, she’s easily persuaded when you take full advantage of your masculine dominance and give her a fear-inducing glare.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      'Despite this, you’re able to dominate and cave her weak mind with a short tirade of skillfully placed words.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('Despite this, the girl caves and accepts the change after you refuse to budge.');
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    html('The girl’s words further seal her refusal: <br><br>');
                    if (s.descroll2 === 1) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>No way! I’m not wet enough… It will only hurt.</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 2) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(
                        ' <em>I’m not up for it right now, okay? I’m still dry down there and it will just be painful.</em>',
                      );
                    }
                    text(' ');
                    if (s.descroll2 === 3) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>Actually, I’m a bit sore so I’ll pass.</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 4) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>No… I don’t feel up to it, okay?</em>');
                    }
                    text(' ');
                    s.pic = 3;
                    text(' ');
                    s.action8 = true;
                    s.cancelact = true;
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.willpower >= 40 && t.specialok !== true) {
                text(' ');
                if (s.gotoanal === true && s.analvirgin === false) {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      "The girl is so upset that she's holding one of her hands over her anus, ready to physically resist you if you force yourself on her ass!",
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      'The girl even creates some distance between you, just to signal that her ass is out of reach at the moment.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    html(
                      'The girl refuses, clearly expressing it with both her body language and determined words: <br><br>',
                    );
                    if (s.descroll2 === 1) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>No, it’s not going in there. A big, fucking no-no!</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 2) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>Oh, that’s a no-no. Forget it, man!</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 3) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>Ops! Not in there. Okay? </em>');
                    }
                    text(' ');
                    if (s.descroll2 === 4) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      text(' ');
                      el('em', {}, () => {
                        text('I won’t let you fuck me there! No way! ');
                        if (s.analwear >= 20) {
                          text(' I’m too sore right now, anyway.');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    html('The girl sends a clear message by saying: <br><br>');
                    if (s.descroll2 === 1) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      text(' ');
                      el('em', {}, () => {
                        text('Ehm, no. Stop it! ');
                        if (s.analwear >= 20) {
                          text('You’ve fucked me enough back there, I’m too sore!');
                        }
                      });
                    }
                    text(' ');
                    if (s.descroll2 === 2) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>That’s a NO!</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 3) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      html(' <em>In your dreams! It’s not going in there.</em>');
                    }
                    text(' ');
                    if (s.descroll2 === 4) {
                      el('strong', {}, () => {
                        show(s.girlname, '$girlname');
                        text(':');
                      });
                      text(' ');
                      el('em', {}, () => {
                        text('Haha, no, dream on, mister! I’m not taking your cock there.');
                        if (s.cock >= 3) {
                          text('It’s too fucking big.');
                        }
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  s.pic = 3;
                  text(' ');
                  s.action8 = true;
                  text(' ');
                  s.cancelact = true;
                  text(' ');
                }
                text(' ');
                if (s.gotooral === true) {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      'The girl frowns and immediately shoves your manhood away when you move it in front of her face.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      'The girl moves away from your cock with a frown, clearly signaling that this is not something she wants to do.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      'Your suggestion only succeeds in repulsing the girl. She refuses to take your cock in her mouth!',
                    );
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text('The girl refuses! The thought of blowing your ');
                    if (s.masterfilth <= 19) {
                      text('filthy');
                    }
                    text(' cock fills her with disgust.');
                  }
                  html('<br><br>');
                  if (s.descroll2 === 1) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(" <em>That thing isn't going in my mouth, mister!</em>");
                  }
                  text(' ');
                  if (s.descroll2 === 2) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>Haha, forget it. Let’s just continue with what we did, okay?</em>');
                  }
                  text(' ');
                  if (s.descroll2 === 3) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>Never! You really think I want that… that thing in my mouth?</em>');
                  }
                  text(' ');
                  if (s.descroll2 === 4) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>No… No, let’s just go on with what we did, okay?</em>');
                  }
                  text(' ');
                  s.pic = 3;
                  text(' ');
                  s.action8 = true;
                  text(' ');
                  s.cancelact = true;
                  text(' ');
                }
                text(' ');
                if (s.gotopussy === true && s.virgin === false) {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      "Judging from the girl's body posture and dismissive facial expressions, there no way she'll let you fuck her pussy right now.",
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      'Her determination is steady – she even covers her pussy with her right hand, making it clear that it’s a body opening you’re not allowed to use right now.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('And her determination won’t budge.');
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text("And the girl makes it clear that you're not allowed to fuck her right now.");
                  }
                  html('<br><br>');
                  if (s.descroll2 === 1) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(" <em>That thing of yours isn't going inside my snatch, mister!</em>");
                  }
                  text(' ');
                  if (s.descroll2 === 2) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(" <em>Naah, I don't wanna do that!</em>");
                  }
                  text(' ');
                  if (s.descroll2 === 3) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(" <em>No, I'm not up for that right now. Let's do what we did before, okay?</em>");
                  }
                  text(' ');
                  if (s.descroll2 === 4) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(" <em>Please, no. I don't want to. Let's just do what we did before, alright?</em>");
                  }
                  text(' ');
                  s.pic = 3;
                  text(' ');
                  s.action8 = true;
                  text(' ');
                  s.cancelact = true;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action8 === true) {
            text(' ');
            if (s.action8a === true && s.action8b === false) {
              text(' You try to persuade ');
              show(s.girlname, '$girlname');
              html(' into accepting your new suggestion. <br><br>');
              if (s.gotooral === true) {
                text(' ');
                if (s.descroll4 === 1) {
                  html(
                    '<strong>You:</strong> <em>' +
                      'I’d really appreciate if you’d give me some oral pleasure. I promise I’ll make it up to you later!</em>',
                  );
                }
                text(' ');
                if (s.descroll4 === 2) {
                  html(
                    '<strong>You:</strong> <em>' +
                      'If you take my cock in your mouth, I’ll make sure to cut you some slack tomorrow.</em>',
                  );
                }
                text(' ');
                if (s.descroll4 === 3) {
                  html('<strong>You:</strong> <em>Come on, please! Would you do it for me?</em>');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  html(
                    '<strong>You:</strong> <em>' +
                      "You know, I'll be really disappointed if you don’t do this… Your lips are so… Mmh…</em>",
                  );
                }
                text(' ');
                if (s.descroll4 === 5) {
                  html(
                    '<strong>You:</strong> <em>' +
                      'Those cute lips of yours can do magic. Such a waste if they wouldn’t get used!</em>',
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll4 === 1) {
                  html(
                    '<strong>You:</strong> <em>' +
                      'Come on, I promise it’ll be very pleasurable for you if we do that, okay?</em>',
                  );
                }
                text(' ');
                if (s.descroll4 === 2) {
                  html('<strong>You:</strong> <em>I promise I’ll go slow at first! Come on!</em>');
                }
                text(' ');
                if (s.descroll4 === 3) {
                  html(
                    '<strong>You:</strong> <em>I’ll make you scream from pleasure if you let me do this. I promise!</em>',
                  );
                }
                text(' ');
                if (s.descroll4 === 4) {
                  html(
                    '<strong>You:</strong> <em>Could you do it for me? Please? I really think you’d appreciate it!</em>',
                  );
                }
                text(' ');
                if (s.descroll4 === 5) {
                  html("<strong>You:</strong> <em>Come on! Just do it. Why the sad face? You'll not regret it.</em>");
                }
                text(' ');
              }
              html('<br><br>');
              if (s.chance >= 1) {
                text(' ');
                t.charm = true;
                text(' ');
                include('Success');
                html('<br><br>');
                s.pic = 2;
                if (s.descroll === 1) {
                  text(
                    'The girl surrenders and allows you to take her in your suggested way without any further objections.',
                  );
                }
                text(' ');
                if (s.descroll === 2) {
                  text('The girl caves and accepts your suggestion.');
                }
                text(' ');
                if (s.descroll === 3) {
                  text("It's either your sweet-looking eyes or dominating personality that persuades the girl.");
                }
                text(' ');
                if (s.descroll === 4) {
                  text(
                    'Your firm eyes and determined voice are too much for the girl, who surrenders and allows you fuck her as suggested.',
                  );
                }
                html('<br><br>');
                if (s.descroll2 === 1) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(" <em>Alright, alright, we'll do it... Let me just catch my breath first, okay?</em>");
                }
                text(' ');
                if (s.descroll2 === 2) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(' <em>Very well, but please hurry up with it, will you?</em>');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(" <em>Yeah, yeah, okay, I'll do it...</em>");
                }
                text(' ');
                if (s.descroll2 === 4) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(" <em>Ok, let's just get on with it...</em>");
                }
                text(' ');
                if (s.descroll === 1) {
                  s.willpower -= 2;
                }
                text(' ');
                s.cancelact = false;
                text(' ');
                s.action8 = false;
                text(' ');
              }
              text(' ');
              if (s.chance <= 0) {
                text(' ');
                t.mani = true;
                text(' ');
                include('Fail');
                html('<br><br>');
                s.pic = 3;
                if (s.descroll === 1) {
                  text('You cannot persuade the girl so easily. She still refuses!');
                }
                text(' ');
                if (s.descroll === 2) {
                  text('The girl is tough. She won’t back down. ');
                }
                text(' ');
                if (s.descroll === 3) {
                  text("The girl won't let herself be persuaded. She still refuses to do what you suggested. ");
                }
                text(' ');
                if (s.descroll === 4) {
                  text('You fail to bend the girl to your will. She still refuses!');
                }
                html('<br><br>');
                if (s.descroll2 === 1) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(" <em>No way, I won't let you do that to me. I won't change my mind!</em>");
                }
                text(' ');
                if (s.descroll2 === 2) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(" <em>Noo… I don't want to! Is that too hard to understand?</em>");
                }
                text(' ');
                if (s.descroll2 === 3) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text("Please, just let it go, mister! I won't let you ");
                    if (s.gotooral) {
                      text('put it in my mouth');
                    } else {
                      text('fuck me there');
                    }
                    text(', okay?');
                  });
                }
                text(' ');
                if (s.descroll2 === 4) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(" <em>Haha, you're so persistent! But a no is a no, mister! Just accept that.</em>");
                }
                text(' ');
                if (s.descroll === 1) {
                  s.masterlove -= 2;
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action8a === true && s.action8b === true) {
              text(' You try to threaten ');
              show(s.girlname, '$girlname');
              html('! <br><br>');
              if (s.descroll3 === 1) {
                el('strong', {}, () => {
                  show(s.pcFirstName, '$pcFirstName');
                  text(':');
                });
                html(" <em>No. You're gonna do this or I'll make sure you’ll regret it!</em>");
              }
              text(' ');
              if (s.descroll3 === 2) {
                el('strong', {}, () => {
                  show(s.pcFirstName, '$pcFirstName');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text("Haha, what is it that you don't understand? You're my ");
                  if (s.wsex >= 1) {
                    text('wife');
                  } else {
                    text('slave');
                  }
                  text('! And I can whip my ');
                  if (s.wsex >= 1) {
                    text('wife');
                  } else {
                    text('slave');
                  }
                  text(" any time I want to, if she's disobedient.");
                });
              }
              text(' ');
              if (s.descroll3 === 3) {
                el('strong', {}, () => {
                  show(s.pcFirstName, '$pcFirstName');
                  text(':');
                });
                html(" <em>If you don't offer your body to me, I'll whip you! Is that understood?</em>");
              }
              text(' ');
              if (s.descroll3 === 4) {
                el('strong', {}, () => {
                  show(s.pcFirstName, '$pcFirstName');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text("You're gonna regret it if you don't do as I say! Is that understood");
                  if (s.body === 1) {
                    text(' young lady?');
                  } else {
                    text(', ');
                    show(s.girlname, '$girlname');
                    text('?');
                  }
                });
              }
              text(' ');
              if (s.descroll3 === 5) {
                el('strong', {}, () => {
                  show(s.pcFirstName, '$pcFirstName');
                  text(':');
                });
                html(
                  ' <em>You don’t have a say in this, is that understood? Now do as I command or you’ll be sorry!</em>',
                );
              }
              text(' ');
              if (s.descroll3 === 6) {
                el('strong', {}, () => {
                  show(s.pcFirstName, '$pcFirstName');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text(
                    "You're my servant. I hope you understand that? I usually send disobedient girls to Dockgrave. You want to blow 60 men each day? No? Then do as I say!",
                  );
                  t.saiddock = true;
                  text(' ');
                  if (s.wsex >= 1) {
                    text("And yeah, I know you're my wife, but that still means I'm in command!");
                  }
                  text(' ');
                });
              }
              text(' ');
              if (s.descroll3 === 7) {
                el('strong', {}, () => {
                  show(s.pcFirstName, '$pcFirstName');
                  text(':');
                });
                html(" <em>You're my slave! And if a slave misbehaves, a slave gets punished. </em>");
              }
              text(' ');
              if (s.descroll3 === 8) {
                el('strong', {}, () => {
                  show(s.pcFirstName, '$pcFirstName');
                  text(':');
                });
                html(" <em>Now do as I say or I'll make that ass of yours regret it. Is that understood?</em>");
              }
              text(' ');
              if (s.descroll3 === 9) {
                el('strong', {}, () => {
                  show(s.pcFirstName, '$pcFirstName');
                  text(':');
                });
                html(
                  ' <em>' +
                    "Do as I say or you're in serious trouble! That body of yours will regret ever having denied me.</em>",
                );
              }
              html('<br><br>');
              if (s.chance >= 1) {
                text(' ');
                t.mani = true;
                text(' ');
                include('Success');
                html('<br><br>');
                s.pic = 45;
                if (s.descroll === 1) {
                  text(
                    'The girl starts to shiver from fear as your words sink in. She surrenders, letting you have your way with her.',
                  );
                }
                text(' ');
                if (s.descroll === 2) {
                  text(
                    "An expression of fear starts to spread over the girl’s shivering face. You've succeeded in your attempt to threaten her, and she surrenders to your will.",
                  );
                }
                text(' ');
                if (s.descroll === 3) {
                  text('The girl is clearly frightened by your harsh words. Her surrender is confirmed as she utters:');
                }
                text(' ');
                if (s.descroll === 4) {
                  text('You manage to dominate the girl enough for her to surrender.');
                }
                html('<br><br>');
                if (s.descroll2 === 1) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    if (t.saiddock === true) {
                      text("No, not that place. Please. I'll… I'll do it, okay.");
                    } else {
                      text(" Alright... I'll do as you say...");
                    }
                  });
                }
                text(' ');
                if (s.descroll2 === 2) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    if (t.saiddock === true) {
                      text("Alright… I guess one guy's better than 60… I'll do it.");
                    } else {
                      text("Very well... I guess I have no choice. I'm sorry. I didn't mean to offend you.");
                    }
                  });
                }
                text(' ');
                if (s.descroll2 === 3) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    if (s.willpower <= 39) {
                      text('Alright. Yes. Sorry, you’re my master and… and I shouldn’t have disobeyed you...');
                    } else {
                      html(
                        "Alright. Okay, I’ll do it. But I won't forget this. I won't forget that you forced me…<em></em>",
                      );
                    }
                  });
                }
                text(' ');
                if (s.descroll2 === 4) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    if (t.saiddock === true) {
                      text("No. Please, don’t send me to that place… Okay, I'll do it.");
                    } else {
                      text("Please, you don't have to be so mean. I'll do it!");
                    }
                  });
                }
                text(' ');
                s.willpower -= 1;
                text(' ');
                s.happiness -= 1;
                text(' ');
                s.cancelact = false;
                text(' ');
                s.action8 = false;
                text(' ');
                s.arousal -= 3;
                text(' ');
              }
              text(' ');
              if (s.chance <= 0) {
                text(' ');
                t.mani = true;
                text(' ');
                include('Fail');
                html('<br><br>');
                s.pic = 3;
                if (s.descroll === 1) {
                  text("The girl won't bend, despite your dominant words. She’s still defying you!");
                }
                text(' ');
                if (s.descroll === 2) {
                  text("The girl's willpower is adamant and will not bend. She continues to defy you.");
                }
                text(' ');
                if (s.descroll === 3) {
                  text('The ');
                  if (s.age <= 19) {
                    text('teenage');
                  }
                  text(' girl isn’t backing down. She continues to defy you!');
                }
                text(' ');
                if (s.descroll === 4) {
                  text(
                    "The girl isn’t even scared by your words. She looks at you with a defying smile, shaking her head and turning halfway around so that she's no longer facing you.",
                  );
                }
                html('<br><br>');
                if (s.descroll2 === 1) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(' <em>No. Prove it then. Just fucking rape me, asshole!</em>');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    if (t.saiddock === true) {
                      text(
                        "Haha, I think you're bluffing! I'll never come back if I end up at the Docks. And you know that!",
                      );
                    } else {
                      text("I don't think you have the guts! I'm too valuable for you!");
                    }
                  });
                }
                text(' ');
                if (s.descroll2 === 3) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(' <em>You can scream at me as much as you like, but I will not do that!</em>');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    if (t.saiddock === true) {
                      text("Go on, send me away. At least I'll make new friends there. I don’t fucking care!");
                    } else {
                      text('No, I will not do as you tell me! Never. Stop screaming at me!');
                    }
                  });
                }
                text(' ');
                s.masterlove -= 3;
                text(' ');
                s.willpower += 1;
                text(' ');
                if (s.willpower >= 40) {
                  html('<br><br> Your sadistic words have turned ');
                  show(s.girlname, '$girlname');
                  text(' off in such a way that she refuses to continue with any type of sexual intercourse! ');
                  s.cancelact = true;
                  text(' ');
                  s.arousal -= 3;
                  text(' ');
                  s.pic = 3;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.like === true) {
            text(' ');
            show(s.girlname, '$girlname');
            text(' seems to like the change! ');
            s.pic = 2;
            html('<br><br>');
            if (s.gotoanal === true && s.analvirgin === false) {
              text(' ');
              if (s.descroll === 1) {
                text('The girl spread her buttocks really wide for you when you move your cock toward her anus.');
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  'The girl moves in position and arches her back and sticks her ass up for you when you begin to wiggle yourself past her buttocks.',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text('The girl smiles suggestively, before sticking her ass out toward you.');
              }
              text(' ');
              if (s.descroll === 4) {
                text('The girl moans from pleasure and spreads her buttocks apart in a welcoming gesture.');
              }
              text(' ');
            }
            text(' ');
            if (s.gotooral === true) {
              text(' ');
              if (s.descroll === 1) {
                text(
                  'The girl licks her lips in an enticing way when you move your cock toward her mouth. And she gulps it with genuine excitement.',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  'The girl opens her lips and pulls out her tongue - making it clear that your cock is more than welcome to fill her mouth. ',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text('The girl welcomes your cock with an open mouth that she instantly wraps around your shaft.');
              }
              text(' ');
              if (s.descroll === 4) {
                text(
                  'The girl licks her lips and moans suggestively. She gulps your shaft without hesitation and starts working it right away.',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.gotopussy === true && s.virgin === false) {
              text(' ');
              if (s.descroll === 1) {
                text('The girl moves into position, with her right hand working her clitoris.');
              }
              text(' ');
              if (s.descroll === 2) {
                text('The girl smiles at you, obviously looking forward to getting her cunt slammed by your cock.');
              }
              text(' ');
              if (s.descroll === 3) {
                text('The girl gives you an excited smile and makes herself ready for your cock.');
              }
              text(' ');
              if (s.descroll === 4) {
                text(
                  'The thought of getting her pussy fucked makes the girl shiver from excitement. She can barely wait for you to penetrate her.',
                );
              }
              text(' ');
            }
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          include('Actives');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action8 === false && s.cancelact === false) {
              text(' ');
              if (s.gotoanal === true && s.analvirgin === false) {
                link('Penetrate', 'Analini', () => {
                  s.gotoanal = false;
                  s.penetrateanal = true;
                  s.putin = false;
                });
              }
              text(' ');
              if (s.gotoanal === true && s.analvirgin === true) {
                link('Continue', 'Virginmaster', () => {
                  s.gotoanal = false;
                  s.gotoanalvirgin = true;
                  s.putin = false;
                  s.jumpup = 0;
                });
              }
              text(' ');
              if (s.gotooral === true) {
                link('Continue', 'Oralsimulation', () => {
                  s.gotooral = false;
                  s.putin = false;
                  s.oralrounds = 1;
                });
              }
              text(' ');
              if (s.gotopussy === true && s.virgin === false) {
                link('Continue', 'Pussymaster', () => {
                  s.gotopussy = false;
                  s.action6 = true;
                  s.action12 = true;
                  s.putin = false;
                  s.jumpup = 0;
                });
              }
              text(' ');
              if (s.gotopussy === true && s.virgin === true) {
                link('Continue', 'Virginmaster', () => {
                  s.gotopussy = false;
                  s.gotovirgin = true;
                  s.putin = false;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.action8 === true) {
              text(' ');
              if (s.action8a === false) {
                link('Persuade', 'ChgDirect', () => {
                  s.action8a = true;
                });
              } else {
                html('<p class="usedpass">Persuade</p>');
              }
              text(' ');
              if (s.action8a === true && s.action8 === true && s.action8b === false) {
                link('Threaten', 'ChgDirect', () => {
                  s.action8b = true;
                });
              } else {
                html('<p class="usedpass">Threaten</p>');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.cancelact === false) {
              text(' ');
              if (s.comesfrom === 1) {
                link('Go back', 'Oralsimulation', () => {
                  s.gotopussy = false;
                  s.gotoanal = false;
                  s.gotooral = false;
                  s.cancelact = false;
                  s.action8 = false;
                  s.action8a = false;
                  s.action8b = false;
                });
              }
              text(' ');
              if (s.comesfrom === 2) {
                link('Go back', 'Analsimulation', () => {
                  s.gotopussy = false;
                  s.gotoanal = false;
                  s.gotooral = false;
                  s.cancelact = false;
                  s.action8 = false;
                  s.action8a = false;
                  s.action8b = false;
                });
              }
              text(' ');
              if (s.comesfrom === 3) {
                link('Go back', 'Pussysimulation', () => {
                  s.gotopussy = false;
                  s.gotoanal = false;
                  s.gotooral = false;
                  s.cancelact = false;
                  s.action8 = false;
                  s.action8a = false;
                  s.action8b = false;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.action8 === true) {
              text(' ');
              link('Cancel sex', 'Finishsex', () => {
                s.event1 = true;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('BondInt');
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
