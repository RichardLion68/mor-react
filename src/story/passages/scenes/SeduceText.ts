// Migrated from Twine passage "SeduceText".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'SeduceText', tags: [] };

export default function p_SeduceText() {
  include('SedRules');
  text(' ');
  if (s.action1) {
    text(' ');
    if (s.kissround === 0) {
      text(' ');
      if (s.action === 0) {
        text(' ');
        s.descroll = random(1, 3);
        text(' ');
        if (s.descroll === 1) {
          text('You drop a couple of kisses on ');
          show(s.girlnames, '$girlnames');
          text(' cheeks, while giving her an affectionate gaze. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You move in right away and wrap your lips around ');
          show(s.girlnames, '$girlnames');
          text(' mouth, which you begin to kiss passionately.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You gently grab ');
          show(s.girlnames, '$girlnames');
          text(' head and drop a couple of passionate kisses over her mouth.');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 2) {
        text('After moving your tongue over ');
        show(s.girlnames, '$girlnames');
        text(
          ' body for a few minutes, you steer it up toward her mouth and start to kiss her in the old-fashioned way instead. ',
        );
      }
      text(' ');
      if (s.action === 3) {
        text('After ravaging ');
        show(s.girlnames, '$girlnames');
        text(
          " body for a couple of minutes, you decide to calm the situation by giving her a couple of tender kisses instead of the molestation you've exposed her too so far.",
        );
      }
      text(' ');
      if (s.action === 4) {
        text('While gently caressing ');
        show(s.girlname, '$girlname');
        text(', you decide to move your head closer toward her face. After gazing at your ');
        if (s.wsex >= 1) {
          text('wife');
        } else {
          text('slave');
        }
        text(' passionately for a couple of seconds, you let your tongue slither its way into her mouth.');
      }
      text(' ');
      if (s.action === 5) {
        text('You stop kneading ');
        show(s.girlnames, '$girlnames');
        text(' body and work your way up to her face, which you start to kiss with gentle tenderness. ');
        s.massageround = 3;
        text(' ');
      }
      text(' ');
      if (s.action === 6) {
        text('With both of your hands on ');
        show(s.girlnames, '$girlnames');
        text(' breasts, you move in on her face and start to overwhelm her with passionate kisses.');
      }
      text(' ');
      if (s.action === 7) {
        text('You let your tongue slide between ');
        show(s.girlnames, '$girlnames');
        text(' ');
        if (s.body === 1) {
          text('sleek');
        }
        text(
          ' pussy-lips one more time before you begin to climb over her body, suggestively and slowly. The journey ends at her mouth, which you smother with a couple of loving kisses.',
        );
      }
      text(' ');
      if (s.action === 8) {
        text('While holding your hand over ');
        show(s.girlnames, '$girlnames');
        text(' ');
        show(s.pussypart, '$pussypart');
        text(', you move in on her face and start to kiss it with subtle eagerness.');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.kissround === 1) {
      text('You continue to kiss ');
      show(s.girlname, '$girlname');
      html('.<br><br>');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower <= 0) {
      text(' ');
      if (s.descroll === 1) {
        text(
          ' She reacts obediently and allows you to stick your tongue into her oral cavity without resistance. The lack of passionate response reveals that she’s just doing it to please you, however. ',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'Despite a noticeable awkwardness, she allows you to kiss her without any verbal or physical objections. You’re free to move your tongue all over her lips, down her neck, and back into her mouth where you indulge in the taste of your ',
        );
        if (s.wsex >= 1) {
          text("wife's");
        } else {
          text("slave's");
        }
        text(' ');
        if (s.age <= 18) {
          text('youthful');
        } else {
          text('feminine');
        }
        text(' flavors.');
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          "There's a noticeable revulsion from the girl when you pull her neck toward you, but she allows you throttle her with your tongue as you tunnel it deeper and deeper inside her mouth.<br>" +
            '<br>',
        );
        show(s.girlname, '$girlname');
        text(' squints her eyes shut during the process, giving you a clear sign that she’s uncomfortable ');
        if (s.masterage >= 46) {
          text('letting an old man like you');
        } else {
          text('having a dominant man like you');
        }
        text(
          ' indulging himself with her body. But she’s become too obedient to put up any form of physical resistance.',
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text('Your ');
        if (s.wsex >= 1) {
          text('wife');
        } else {
          text('slave');
        }
        text(
          " responds obediently, trying to put up a good show by acting back in a noticeable false way. A trailing tear of disgust reveals the girl's true emotions about the intensive make-out you force her to go through. ",
        );
        if (s.descroll2 >= 3) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 3) {
              text('You’re so kind to me, ');
              show(s.callname, '$callname');
              text('. I… I love you… ');
              if (s.masterlove <= 19) {
                text('(sobbing)');
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I hope… I hope you're satisfied with your ");
              if (s.wsex >= 1) {
                text('wife');
              } else {
                text('slave');
              }
              text(', ');
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('I… I’m ready for you… ');
              show(s.callname, '$callname');
              text('. If you want to take this one step further.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 <= 2 && s.kissingxp <= 89) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <b>Kissing skill</b> has increased by one!');
        s.kissingxp += 1;
      }
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.kissround += 1;
      text(' ');
      s.humiliation += 1;
      text(' ');
      s.action = 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 1 && s.willpower <= 39) {
      text(' ');
      if (s.kissround === 0) {
        text(' ');
        if (s.descroll === 1) {
          html(
            'The girl succumbs to your dominating personality after some initial resistance, but you have to maintain a firm hold around her neck in order to continue uninterrupted. <br>' +
              '<br>' +
              'She remains cold and stiff for the entire act, obviously feeling uncomfortable having you moistening her face like this.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            'The girl quickly pulls her head away as you try to kiss her. Your determination eventually becomes too much, however, and she doesn’t offer any further resistance after you’ve kissed her a second time. <br>' +
              '<br>Unfortunately, there are no signs that ',
          );
          show(s.girlnames, '$girlnames');
          text(" actually enjoying what you're doing right now.");
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl moans with obvious discomfort and tries to get away from your face as it tries to find a passionate response. You continue to hold her steady and firmly - which eventually makes her succumb, enabling you to continue your act of one-sided lovemaking.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text("You’re met by a short moment of resistance before the girl succumbs. It's obvious that ");
          show(s.girlnames, '$girlnames');
          text(' not appreciating your smothering mouth and she continues to be uneasy during the entire act.');
        }
        text(' ');
      }
      text(' ');
      if (s.kissround >= 1) {
        text(' ');
        if (s.descroll === 1) {
          text(
            "By now, it’s obvious that the girl's finding this revolting, and her body language tries to signal that she’d appreciate if you could stop.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl’s a bit uneasy and it’s obvious that she’s not enjoying herself. You’re not pushed away, but you get no passion in return.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The ordeal transforms into a strained act when the girl’s aversion becomes more and more obvious. She moves her body awkwardly from side to side and keeps her mouth shut tight, making it impossible for you to get past her teeth. She’s not physically resisting you, but the way things are going won’t have a positive outcome on the girl’s arousal and feelings for you.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'A growing tenseness tells you that the girl’s not enjoying herself and your intimate invasiveness has a very negative impact on her arousal.',
          );
        }
        text(' ');
      }
      text(' ');
      s.action = 1;
      text(' ');
      s.arousal -= 2;
      text(' ');
      s.kissround += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 40) {
      text(' ');
      if (s.kissround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl refuses to let you kiss her! She immediately moves her head away, effectively ending your intimate initiative.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(" shakes her head and moves away from your embrace. She won't let you kiss her!");
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            " firmly shows you that she's not interested in letting you kiss her. She moves away from your embrace and stares at you with resentment.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          show(s.girlname, '$girlname');
          text(
            ' is very reluctant to let you kiss her. She refuses - showing it by moving away from your embrace and looking at you with an angry gaze.',
          );
        }
        html('<br><br>');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Fucking stop it, asshole!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('No, I’m not interested, okay? Just leave me alone.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "You’re disgusting! Fucking get off me! Don’t think I wanna hang out with you like this, after what you've done to me.",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I’m not interested in kissing you! ');
              if (s.masterlove >= 15) {
                text('Stop it!');
              } else {
                text('You’re a disgusting creep!');
              }
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Just fucking leave me alone, okay?');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10 && s.scarefactor <= 1) {
          text(' ');
          if (s.arousal <= 2 && s.masterlove <= 69) {
            text(' ');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Ehm… No… Please, stop kissing me, okay?');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Please… Your breath… it’s not… fresh…');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I’m not in the mood for smooching… Please respect that!');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("Hey! Stop that… I'm not interested, okay?");
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('No… I don’t want to, okay?');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.arousal >= 3 || s.masterlove >= 70) {
            text(' ');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Hehe, no, please, why don’t we try something different?');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Please… Your breath… it’s not… really fresh! Do something else, come on!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I don’t feel fresh in my mouth! Let’s do something else, okay?');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Hey, sir! (laughs) Stop it!');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('(Smile) I’d prefer if we’d do something else, okay?');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.kissround >= 1) {
        text(' ');
        if (s.descroll === 1) {
          text(
            ' After a minute of making out, you feel a strained stiffness spreading through the girl’s body, and you understand that the act has become a bit too much as she suddenly moves her head away. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            " The lustful atmosphere you enjoyed just a minute ago subsides, and a rigid uneasiness from the girl makes it clear that she doesn't want to continue. She wriggles herself free from your embrace and leans back far enough to make it impossible for you to kiss her again.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            " The lustful atmosphere quickly fades, however, and you're met by a rigid stiffness as the girl's obviously not enjoying the intensiveness of your actions anymore. She shakes her head and pulls away, enough to make it impossible for you to reach her mouth again. ",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            " Your intensiveness fails to entice the girl, who frowns at your advances and pulls her head away. You've obviously rushed it a bit too much for her to feel comfortable. ",
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Hey… this is going too fast, okay?');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Please, just stop it, okay?');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Please… ');
            if (s.willpower >= 35) {
              text('Fuck');
            } else {
              text('Oow');
            }
            text(', you bit my lip! It hurts!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Hey mister, this is moving too fast for me. ');
            if (s.age <= 18 && s.masterage >= 40) {
              text("And… And it feels like I'm kissing my grandpa. I hope you understand.");
            }
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Hey man, please, calm down, okay?');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.arousal -= 2;
      text(' ');
      s.refuse1 = true;
      text(' ');
      s.action = 0;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      if (s.kissround === 0 && s.arousal <= 2) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl follows your lead after a couple of seconds and kisses you back with growing intensity. It’s obvious that she’s liking this!',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'A few seconds pass before her shivering lips catch up with yours – you’ve obviously managed to entice the girl enough to get a positive response and the two of you have a heated exchange for a couple of minutes.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl closes her eyes but doesn’t resist as you stroke your lips over her face. A couple of intense breaths later, she surrenders to the built-up passion and starts kissing you back. ',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'Her lips are a bit hard to pry open, but it only takes a couple of seconds before she has to give in to the heated lustfulness after feeling tremors of arousal building up inside her body.',
          );
        }
        text(' ');
        if (s.arousal >= 2) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Mmh… Hey… (laughter)… What are you up to, mister?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Mmmh… You’re so soft…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Mmh… Yes… This is quite nice actually… (smiles)');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Oooh… Mmmh… You like the taste of my lips?');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('(Laughter) I like this… Come on, kiss me again…');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.kissround === 1 || s.arousal >= 3) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl responds with the same intense passion. Your tongues dance in unison inside her mouth for a couple of minutes, and the taste of her youthfulness greatly increases your own arousal as well. ',
          );
          s.cumbuild += 1;
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            ' The girl responds with passion and moves your act into a heated dance by letting your tongues play together inside her mouth. <br>' +
              '<br> You feel a shiver of excitement running through ',
          );
          show(s.girlnames, '$girlnames');
          text(
            ' body as the show transforms into a slithering whirl – it’s clear that she’s become considerably aroused by the intense foreplay. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "She responds passionately and clings herself to you with an aroused hunger. It's almost angelic: the sensation of the girl’s tongue tucked warmly against yours, while the youthful smell from her body fills your head.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "The girl gives you an immediate response, filled with heated passion and lustful vigor. Your tongues play together inside her mouth for a moment that feels forever. And it's delicious in every way, but you have to fight your primal emotions that tempts you to jump the girl and force yourself inside her.",
          );
        }
        text(' ');
        if (s.arousal < t.sedarousalcap) {
          s.arousal += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 <= 2 && s.kissingxp <= 89) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <b>Kissing skill</b> has increased by one!');
        s.kissingxp += 1;
      }
      text(' ');
      if (s.skillroll <= 5 && s.kisskill <= 119) {
        html('<br><br>Your <strong>Kissing skill (+1)</strong> has increased!');
        s.kisskill += 1;
      }
      text(' ');
      s.kissround += 1;
      text(' ');
      if (s.arousal < t.sedarousalcap) {
        s.arousal += 1;
      }
      text(' ');
      s.action = 1;
      text(' ');
      s.stress -= 1;
      text(' ');
      if (s.arousal <= 0) {
        s.arousal = 1;
      }
      text(' ');
      s.refuse2 = false;
      text(' ');
      s.refuse3 = false;
      text(' ');
      s.refuse4 = false;
      text(' ');
      s.refuse6 = false;
      text(' ');
      s.refuse7 = false;
      text(' ');
      s.refuse7b = false;
      text(' ');
      s.refuse7c = false;
      text(' ');
      s.refuse8a = false;
      text(' ');
      s.refuse8 = false;
      text(' ');
      s.refuse9 = false;
      text(' ');
      s.refuse10 = false;
      text(' ');
    }
    text(' ');
    s.caressround = 0;
    text(' ');
    s.bodykissround = 0;
    text(' ');
    s.boobfondleround = 0;
    text(' ');
    s.lickround = 0;
    text(' ');
    s.talkround = 0;
    text(' ');
    s.tempstamina -= 1;
    text(' ');
    s.action1 = false;
    text(' ');
  }
  text(' ');
  if (s.action2) {
    text(' ');
    if (s.bodykissround === 0) {
      text(' ');
      if (s.action === 0) {
        text(' You move down below ');
        show(s.girlnames, '$girlnames');
        text(
          ' face and start to lick and bite her body, trying to balance the act with both tenderness and sexual stimulation.',
        );
      }
      text(' ');
      if (s.action === 1) {
        text(' You leave ');
        show(s.girlnames, '$girlnames');
        text(
          ' face alone for now and focus on the parts below her chin, which you kiss and lick with hungry devotion.',
        );
      }
      text(' ');
      if (s.action === 3) {
        text('Instead of abusing ');
        show(s.girlname, '$girlname');
        text(
          ", you decide to shift the savageness into a more subtle form of intimacy by kissing and licking the girl's body, with a tenderness that is the opposite of what you did just a few seconds ago. ",
        );
      }
      text(' ');
      if (s.action === 4) {
        text(' While hugging and moving your hands over ');
        show(s.girlname, '$girlname');
        text(', you begin to smooch her neck, breasts, and belly with hungry, but still respectful, kisses. ');
      }
      text(' ');
      if (s.action === 5) {
        text('You start to taste and lick ');
        show(s.girlnames, '$girlnames');
        text(
          ' body while still kneading it with your hands. The transition is subtle and careful, but after 30 seconds, you’ve stopped massaging her and shifted entirely to an act where you smother the girl with hungry kisses.  ',
        );
      }
      text(' ');
      if (s.action === 6) {
        text('You lift your hands away from ');
        show(s.girlnames, '$girlnames');
        text(' ');
        show(s.boobparts, '$boobparts');
        text(' and focus on blessing her body with wet, hungry kisses instead.');
      }
      text(' ');
      if (s.action === 7) {
        text('You let your tongue slip out from ');
        show(s.girlnames, '$girlnames');
        text(
          ' pussy and start to kiss her belly and breasts with the same hungry strokes you applied to her clitoris. ',
        );
      }
      text(' ');
      if (s.action === 8) {
        text('You let go of ');
        show(s.girlnames, '$girlnames');
        text(' pussy and focus on overwhelming her with hungry kisses instead. ');
      }
      text(' ');
    }
    text(' ');
    if (s.bodykissround === 1) {
      text(' ');
      if (s.action13 === false) {
        text(' You continue to kiss ');
        show(s.girlname, '$girlname');
        text(' over her ');
        if (s.body <= 2) {
          text('petite');
        }
        text(' body and move your lips between her breasts, belly, and upper arms. ');
      }
      text(' ');
      if (s.action13 === true) {
        text(' Despite ');
        show(s.girlnames, '$girlnames');
        text(
          " obvious rejections, you continue to kiss her body with even more determination, and let your lips move over her breasts, belly, and upper arms. You hope to sway the girl's reluctance by showing her your devotion. ",
        );
        s.masterlove -= 1;
        text(' ');
        s.action13 = false;
        text(' ');
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance <= 0 && s.willpower <= 0) {
      text(' ');
      if (s.bodykissround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text('The obedient ');
          if (s.age <= 19) {
            text('teenager');
          } else {
            text('girl');
          }
          text(
            ' allows you to taste her in any way imaginable. She doesn’t even complain when you reach her most sensitive parts. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('Your obedient ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(' allows you to lick and taste her in any way you want. Her eyes are expressionless as you fondle her ');
          if (s.body <= 2) {
            text('small');
          }
          text(
            ' breasts and create wet trails with your tongue as it moves over her belly. She lets out an occasional gasp or twitch when you bite her inner thighs and move too far below her navel but is otherwise motionless.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl offers her entire body and allows you to fondle every part of it without resistance. She makes a silent cry of despair once or twice when you reach her most sensitive parts but doesn't show a hint of physical rejection at any time during the disgraceful act.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'The girl offers herself entirely to you, despite a noticeable discomfort, and doesn’t show any physical resistance other than a faint shiver when you reach her delicates with your mouth. She even bends backward and spreads her legs apart – making it easier for you to reach the areas of her body that you want to molest.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.bodykissround >= 1) {
        text(' ');
        if (s.descroll === 1) {
          text(
            "You've gone a bit too far in your eagerness to taste her body - but the girl holds herself available and unfolded, despite the sensation of discomfort running through her.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            'The girl gasps from discomfort when your enthusiasm becomes too much for her to withstand. She has to fight the urge to crawl into a more protective position, forcing you to grab her arms and hold them down if you want to continue uninterrupted. <br>' +
              '<br>But the small notion of resistance from ',
          );
          show(s.girlname, '$girlname');
          text(" is easily subdued, since you've molded her mind into a state of almost total servitude. ");
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The aggressiveness makes her gasp from discomfort and you're almost turning your loving act into an abuse when you bite down on some very sensitive parts of her body. Her obedience wins the day, however, and she even tries to smile at you when you continue to moist her body with your tongue. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(' Despite a show of obviously false affection from your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          html(
            ', including wide smiles and making shivering, uneasy strokes over your back, the scene transforms into a borderline rape as your enthusiasm becomes selfish and overly hungry. <br>' +
              '<br>' +
              "Tears begin to stream down the girl's cheeks as feelings of disgust and discomfort grips her entire body. She doesn’t want this to continue but is too afraid to resist you physically. ",
          );
        }
        text(' ');
      }
      text(' ');
      s.action = 2;
      text(' ');
      s.kissround = 0;
      text(' ');
      s.bodykissround += 1;
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.humiliation += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 1 && s.willpower <= 39) {
      text(' ');
      if (s.bodykissround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl tries to resist you by pushing your head away when it reaches her sensitive parts. Your resilience eventually makes her submit, but she’s unresponsive and constricted during the entire act.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("You're met by some initial resistance, but the ");
          if (s.age <= 19) {
            text('young');
          }
          text(
            ' girl’s too mentally frail to resist your determination for longer than a couple of seconds. It turns into a rather stiff and unpleasant experience for the both of you, but you manage to show her that you’re the one in charge when it comes to making intimate initiatives. ',
          );
          if (s.willpower >= 15) {
            html('<br><br>');
            el('b', {}, () => {
              el('em', {}, () => {
                show(s.girlnames, '$girlnames');
                text(' WILLPOWER has decreased!');
              });
            });
            s.willpower -= 1;
          }
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            'It’s obvious that the girl finds your act distasteful, but she lets you taste her body for almost a full minute before the aversion becomes too much, forcing her to finally shove you away.  <br>' +
              '<br>',
          );
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Please, I can’t let you do this. It’s… not… It doesn’t feel right. I don’t feel comfortable…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Please, just stop it, okay? ');
              if (s.age <= 19 && s.arousal <= 2 && s.willpower >= 20 && s.masterage >= 40 && s.masterlove <= 49) {
                text('An old man shouldn’t be doing this to a girl my age…');
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I’m not in the mood for this right now. Please, respect that!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I’m sorry… I… I don’t feel very well… Please… I can't do this right now.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Sorry, sir, I can’t go on with this. I… I hope you understand.');
            }
            text(' ');
          });
          text(' ');
          s.action13 = true;
          text('  ');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'The girl seems uncomfortable at first but is obviously too kind or too afraid to physically resist you. She allows you to slather your tongue over her body but utters a gasp of discomfort when a bite or munch becomes too intimate. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.bodykissround >= 1) {
        text(' ');
        if (s.descroll === 1) {
          text(
            "The act has become too much for the girl to handle by now. She's grown stiff and uneasy, expressing an awkwardness that's far away from how you really want her to feel.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            'Your saliva covers most of the girl’s delicate parts by now but something about your intensity and sexual hunger has turned her off. She lets you do her for a couple of minutes but shoves your head away the moment your teeth bite down over her groin. <br>' +
              '<br>',
          );
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Hey… No, no, please, that’s a bit too much!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('No, don’t do that, please. Not there.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Ouch, no, please, I don’t feel comfortable when you do that.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I’m sorry, I just can’t let you do that. It’s too… much…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('It tickles! Please, I can’t stand it, ');
              show(s.callname, '$callname');
              text('! I don’t want you down there.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            ' Your playful tugs have become a bit too much by now, and the girl seems really uncomfortable. She has to gather all her mental strength to avoid rejecting you, and the last couple of minutes of kissing her body are like licking a dead fish – devoid of both response and sexual arousal. ',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'Her response is clearly not that of someone who’s enjoying herself. A rigid stiffness envelops her entire body and you’re met by a silent rejection that almost turns you off as well.',
          );
        }
        text(' ');
      }
      text(' ');
      s.action = 2;
      text(' ');
      s.arousal -= 2;
      text(' ');
      s.kissround = 0;
      text(' ');
      s.bodykissround += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 40) {
      text(' ');
      if (s.descroll === 1) {
        text('The girl pushes you away immediately. There’s no way she’ll let you do that to her right now.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('The girl gives you an irritated glare and wiggles herself free from your grasp. ');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'The girl meets your attempt at seducing her with coldness and refusal. She lets you taste her body for only a couple of seconds before pushing your head away.',
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          'Despite your show of gentle appreciation, she finds that you’ve gone too far and pushes your head away from her body.',
        );
      }
      html('<br><br>');
      if (s.masterlove <= 9 && s.arousal <= 1) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Hey, what the hell are you doing? I’m not okay with that!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Get your ugly hands of me, asshole! Just leave me alone!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('You’re a perv! Don’t fucking try it, man!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('What the hell do you think you’re doing? Asshole! ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Hey, fuck you! Just leave me alone, okay?');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 10 || s.arousal >= 2) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Hey, what the hell are you doing? I’m not okay with that!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Please, don’t go there! Not now. I’m not really comfortable with you doing me in that way.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Ehm… Hehe, no, please, stop it!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('(Giggles) Fuck no, this is not okay!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('No, no, not there, okay? You’re moving forward too fast!');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.action = 0;
      text(' ');
      s.refuse2 = true;
      text(' ');
      s.arousal -= 2;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      if (s.bodykissround === 0 && s.arousal <= 2) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'Your intimate act clearly manages to entice her. The girl responds with pleasurable moans as she closes her eyes and strokes her hands all over her body, while you continue to have your way with her.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'You’re successful in getting her aroused. At first, the girl’s body is a bit stiff, but your skilled ways in seducing ',
          );
          if (s.age <= 18) {
            text('young girls');
          } else {
            text('the opposite sex');
          }
          text(' make her succumb to your tongue’s pleasurable strokes.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl loosens up after some initial stiffness and it becomes clear that she loves what you’re doing to her. She cannot hold back her arousal and utters many pleasurable moans in response to your tongue as it moves down over and below her ',
          );
          show(s.boobparts, '$boobparts');
          text('.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'The girl doesn’t know what to do at first, but it’s obvious that you’ve succeeded in arousing her. She grabs your head as it moves over her body, and you feel a trembling excitement through your lips as you use them to entice ',
          );
          show(s.girlnames, '$girlnames');
          text(' delicate areas.');
        }
        text(' ');
      }
      text(' ');
      if (s.bodykissround >= 1 || s.arousal >= 3) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl purrs like a pussycat when another bout of excited tremors run through her. She bends back and offers herself entirely to you – giving your tongue access to every delicate part of her body.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'Your tongue moves exactly at the right spots, enthralling her into an even deeper dimension of excitement. When you bite down at her ',
          );
          show(s.pussypart, '$pussypart');
          text(', she lets out a lustful scream that echoes out in the hallway.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "This time, you manage to pull her into even deeper sexual pleasure by perfectly placed bites and kisses over her breasts. Your move causes a bout of lustful tremors that thoroughly rock the girl's body. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('This time, you succeed in pulling the girl into a state of perfect sexual ecstasy, as you kiss her ');
          show(s.boobparts, '$boobparts');
          text(' and caress her ');
          show(s.pussypart, '$pussypart');
          text(' simultaneously. Excited tremors rock ');
          show(s.girlnames, '$girlnames');
          text(
            ' body, and she utters a constant flow of ecstatic mumblings as you continue doing her for a couple of minutes.',
          );
        }
        text(' ');
        if (s.descroll >= 3 && s.arousal >= 3 && s.willpower >= 1) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Oww… Yes… Please… Take me!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Yeah… Oh, yeah, I really like this!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Mmmm… I’m so horny right now… ');
              if (s.arousal >= 6) {
                text('I feel like I wanna come!');
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('(Giggles) Fuck… Ooww… Yeah, take my body! That’s it!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("MMh…. Yeah… Mmm… That's right… (continued moans)");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.skillroll <= 5 && s.kisskill <= 99) {
        html('<br><br>Your <strong>Kissing skill (+1)</strong> has inreased!');
        s.kisskill += 1;
      }
      text(' ');
      s.refuse1 = false;
      text(' ');
      s.refuse3 = false;
      text(' ');
      s.refuse4 = false;
      text(' ');
      s.refuse6 = false;
      text(' ');
      s.refuse7 = false;
      text(' ');
      s.refuse7c = false;
      text(' ');
      s.refuse7b = false;
      text(' ');
      s.refuse8a = false;
      text(' ');
      s.refuse8 = false;
      text(' ');
      s.refuse9 = false;
      text(' ');
      s.refuse10 = false;
      text(' ');
      if (s.arousal < t.sedarousalcap) {
        s.arousal += 2;
      }
      text(' ');
      s.action = 2;
      text(' ');
      if (s.arousal <= -1) {
        s.arousal = 1;
      }
      text(' ');
      s.bodykissround += 1;
      text(' ');
    }
    text(' ');
    s.kissround = 0;
    text(' ');
    s.caressround = 0;
    text(' ');
    s.boobfondleround = 0;
    text(' ');
    s.lickround = 0;
    text(' ');
    s.talkround = 0;
    text(' ');
    s.action2 = false;
    text(' ');
    s.tempstamina -= 1;
    text(' ');
    if (s.descroll2 <= 2) {
      s.stampoints -= 1;
    }
    text(' ');
  }
  text('  ');
  if (s.action3) {
    text(' ');
    if (s.aggroround === 0) {
      text(' ');
      if (s.descroll2 === 1) {
        text('Suddenly, after a flash of intense desire, you decide to grab ');
        show(s.girlnames, '$girlnames');
        text(' ');
        show(s.pussypart, '$pussypart');
        text(' and moan dirty words into her ear. ');
        if (s.masterage >= 45 && s.age <= 19) {
          text("The things you whisper concerns despicable things you'd like to do to her young body.");
        }
        text(" You're showing no respect or compassion whatsoever. ");
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' Suddenly, you begin to move your hands all over ');
        show(s.girlnames, '$girlnames');
        text(
          " private areas with hungry selfishness. There's no sign of leniency as you rub her pussy and squeeze her breasts in a show of utter humiliation.",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(' You humiliate ');
        show(s.girlname, '$girlname');
        text(
          ' by fondling the girl’s pussy and breasts while holding her neck in a firm grip. A demeaning slur of words further degrade your ',
        );
        if (s.wsex >= 1) {
          text('wife');
        } else {
          text('slave');
        }
        html(': <br><br><b>You:</b> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text('You like my hand rubbing your pussy? ');
            if (s.age <= 18) {
              text('You like it when an older guy ravages your teenage body?');
            } else {
              text(' (Laughter) I bet you like it when a man has his way with you.');
            }
          }
          text(' ');
          if (s.descroll === 2) {
            text('I think you like this. Yeah, I bet you love it when someone dominates your ');
            if (s.age <= 19) {
              text('little');
            } else {
              text('sexy');
            }
            text(' body.');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Tell me, are you a good ');
            show(t.callit, '_callit');
            text("? Are you daddy's little cocksucker?");
          }
          text(' ');
          if (s.descroll === 4) {
            text('I know you love it when I touch you like this. It turns you on. It makes that ');
            if (s.age <= 19) {
              text('teen');
            } else {
              text('tight');
            }
            text(' pussy of yours really wet, doesn’t it?.');
          }
          text(' ');
          if (s.descroll === 5) {
            text('It’s time for this little body of yours to know how a real man feels like. Spread your legs.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(' You break out in a sadistic laugh as you press your hand in between ');
        show(s.girlnames, '$girlnames');
        text(' legs and start to squeeze her ');
        show(s.pussypart, '$pussypart');
        text(' really hard. ');
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(' You scream out from mad sexual desire as you turn ');
        show(s.girlname, '$girlname');
        text(" around and press your lower body against her ass. The girl's boobs and ");
        show(s.pussypart, '$pussypart');
        text(
          ' are then treated like a couple of nuts in a nutcracker as you squeeze them without any concern for her well-being or sexual integrity.',
        );
      }
      html('<br><br>');
      if (s.descroll2 <= 2) {
        s.stampoints -= 1;
      }
      if (s.descroll2 <= 3) {
        s.tempstamina -= 5;
      }
    }
    text(' ');
    if (s.aggroround >= 1) {
      text(' ');
      if (s.descroll2 === 1) {
        text(' You continue your abuse of ');
        if (s.arousal <= 0) {
          text('poor');
        }
        text(' ');
        show(s.girlname, '$girlname');
        text(
          " by grabbing the girl's chin with one of your hands and pushing her head upward. This exposed state makes it easier for your other hand to run a gauntlet between her ass and vagina.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' The rough treatment of ');
        show(s.girlname, '$girlname');
        text(' continues as you let your fingers pinch her ');
        show(s.boobparts, '$boobparts');
        text(
          " really hard, just for the sport of summoning a painful shriek. You're also constantly pressing your throbbing hardon against her body, so that she realizes what's coming up shortly.",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(' As you continue your abusive treatment of ');
        show(s.girlname, '$girlname');
        text(', you shift your focus to the girl’s ');
        if (s.panties === 0) {
          text('naked');
        }
        text(
          ' buttocks and squeeze them hard while eyeing her dominantly – just to send a signal that you’re the one in control right now. ',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(' Your aggressive behavior transforms into a full sexual violation as you continue your act on ');
        show(s.girlname, '$girlname');
        text(
          ". Groping hands and reckless pulls invade the girl's privacy, and it's all done by a sadistic predator that shows no mercy or compassion. ",
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(' Your abusiveness continues as you touch and violate your ');
        if (s.wsex >= 1) {
          text('wife');
        } else {
          text('slave');
        }
        text(' in every possible way; spreading her buttocks apart, fondling her ');
        show(s.pussypart, '$pussypart');
        text(", and biting her neck, without any thoughts on the girl's distress or obvious pain.");
      }
      html('<br><br>');
      if (s.descroll2 <= 2) {
        s.stampoints -= 1;
      }
      if (s.descroll2 <= 3) {
        s.tempstamina -= 5;
      }
    }
    text(' ');
    if (s.chance <= 0 && s.willpower <= 0) {
      text(' ');
      if (s.willpower <= -8) {
        s.descroll += 1;
      }
      text(' ');
      if (s.aggroround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'She responds with a couple of quiet sobs, but is too afraid to resist your abuse physically, allowing you to continue your act for as long as you want. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "You have to break her open a couple of times as she slips in and out of a defensive body posture in response to your aggressiveness. Still, she doesn't put up any intentional resistance, obviously too afraid to cause something that would upset you.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "She puts up an apparent show of distress and discomfort but doesn't object to your mistreatment in any physical way. The girl's obedience is more powerful than her will to break free. ",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('She does her best not to interrupt as you act out your rape fantasies on her. ');
          show(s.girlname, '$girlname');
          text(
            " even spreads her legs apart and sticks her ass out to make it easier for you to touch whatever part of her body you wish to violate. Trembling sighs and watery eyes do a good job at telling the real truth, however - that she's experiencing something very degrading.",
          );
        }
        text(' ');
        if (s.descroll >= 5) {
          text(
            "It becomes obvious that she's not enjoying herself at all after just a few seconds. The girl doesn't put up any form of resistance despite this, however; in fact, she actually spreads her legs apart and bends herself back to make it easier for you to dine on her delicate areas. ",
          );
        }
        text(' ');
        if (s.willpower >= 20) {
          s.willpower -= 1;
        }
        text(' ');
        s.action14 = true;
        text(' ');
      }
      text(' ');
      if (s.aggroround === 1 && s.action14b === false) {
        text(' ');
        if (s.descroll === 1) {
          text(' Your ');
          if (s.wsex >= 1) {
            text("wife's");
          } else {
            text("slave's");
          }
          text(
            " panting heavily by now and fights intense sensations of distress. Her face is moist from sweat and tears, as it's expressing the panic brought on by your molestation. Despite this, she remains in an accessible position, hoping that you've soon satisfied yourself with her body. ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(' Your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            " expresses two conflicting situations - she's crying from distress and looks at you with pleading eyes, but she’s doing so while also holding her hands folded behind her head and spreading her legs apart, which makes her delicate areas fully accessible and an easy target for your ongoing molestation. It's a clear sign of obedience, and an understanding that her body belongs to you. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(' Your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            " is looking straight forward with a blank expression in her face. She's folded her hands behind her head just to make herself more exposed and accessible as you continue your molestation. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(' Your ');
          if (s.wsex >= 1) {
            text('obedient wife');
          } else {
            text('slave');
          }
          text(
            " has no objections to your brutal exploitations. She shrieks when you bite or slap her too hard, but she's always looking straight at you with cautious eyes, ready to follow any commands you might throw at her.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggroround === 1 && s.action14b === true) {
        text(' ');
        if (s.descroll <= 2) {
          text('Despite an earlier show of arousal, ');
          show(s.girlnames, '$girlnames');
          text(
            " ordeal has now transformed into an unpleasant experience. She's too obedient to protest, however, and continues to take your violation like it's her duty.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('Any earlier signs of appreciation have faded away - ');
          show(s.girlname, '$girlname');
          text(
            " expresses clear signs of discomfort and distress as you've managed to push the roughness too far. There’s no indication that the girl's objecting physically to it, however, as her fear for punishments or reprimands is stronger than the aversion she's currently feeling.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text("You've managed to push your roughness too far, making ");
          show(s.girlname, '$girlname');
          text(
            ' distressed and uncomfortable despite earlier signs that she actually appreciated your dominating ways. However, the obedient girl continues holding her body still and shows no signs of becoming less accessible than before. ',
          );
        }
        text(' ');
      }
      text(' ');
      s.action = 3;
      text(' ');
      s.pain += 1;
      text(' ');
      s.stress += 1;
      text(' ');
      s.humiliation += 1;
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.aggroround += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 1 && s.willpower <= 19) {
      text(' ');
      if (s.aggroround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            ' Your harassment causes her to utter a tirade of agonizing screams, but she assumes a more defensive than offensive posture. The girl just wants this to end, hoping that suffering through your sexual thirst is the best way to avoid serious consequences. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            " She becomes terrified when you start your abusive attack and tries to plead herself out of the terrible rape-trap you've decided to snatch her in. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            " You get a couple of yelps and pleading cries in response, and it's obvious that she's extremely uncomfortable. Still, you feel only a faint notion of physical resistance, as she's probably too afraid to turn you down or object too strongly. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            ' She flails her arms at you for a couple of seconds but assumes a more defensive posture, hoping that pleading will help her out of her predicament more than physical resistance. ',
          );
        }
        text(' ');
        if (s.descroll >= 2) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Nooo, please, stop it! I beg you!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('(Sobbing) I… I’m hurting… please, ');
              show(s.callname, '$callname');
              text('… I beg you! Stop it!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Noo… please, I don’t want to… I beg you!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('(Sobs) Please, I beg you, ');
              show(s.callname, '$callname');
              text(', I’ll do anything… please, don’t rape me, I beg you!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('(Sobs) Please, respect my body, ');
              show(s.callname, '$callname');
              text('… I beg you! Don’t do this to me!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 15) {
          s.willpower -= 1;
        }
        text(' ');
        s.scarefactor += 1;
        text(' ');
        s.action14 = true;
        text(' ');
      }
      text(' ');
      if (s.aggroround === 1 && s.action14b === false) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(
            ' has fallen into a catatonic state of sobbing and yelping – terrified over her never-ending nightmare of sexual exploitations and bodily humiliation.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlnames, '$girlnames');
          text(
            " body is a trembling wreck by now, stiff and unresponsive to your sexual exploits. She utters a few yelping sobs but doesn't fight back or object in any obvious way. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            " has completely surrendered by now, and it feels like you're petting a female statue instead of the warm and soft ",
          );
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(" you know the girl could be if she'd relax herself more.");
        }
        text(' ');
        if (s.descroll >= 4) {
          show(s.girlname, '$girlname');
          text(
            " is unresponsive. She's surrendered to your exploitations and tries to escape into a state of physical unconsciousness. It feels like you're petting a dead fish. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggroround === 1 && s.action14b === true) {
        text(' ');
        if (s.descroll <= 2) {
          text('Your brutality has gone too far. What was pleasurable at first has now turned into something that ');
          show(s.girlname, '$girlname');
          text(
            " can't seem to handle emotionally. She's very uncomfortable but tries to ride out the storm, hoping that this won't turn into something worse.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You have gone too far, and ');
          show(s.girlnames, '$girlnames');
          text(
            ' pleasurable moans have transformed into agonizing yelps. She tries to plead, but is too afraid to physically push you away:',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('The pleasurable moment is over for ');
          show(s.girlname, '$girlname');
          text(
            ', as your brutality has become too much for her to stand. She yelps from discomfort and looks at you with watery, pleading eyes:',
          );
        }
        text(' ');
        if (s.descroll >= 3) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('I… I don’t… I don’t feel comfortable, ');
              show(s.callname, '$callname');
              text('. Please, can’t we do something else?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('You… You’re hurting me… Please… Get… Get off me…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('It hurts… Please, ');
              show(s.callname, '$callname');
              text('…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (s.age >= 18) {
                text('Oww… I… It hurts… Please…');
              } else {
                text(
                  'No please… I beg you! You could be my father, I don’t feel comfortable when you touch me like this!',
                );
              }
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Please, ');
              show(s.callname, '$callname');
              text(', you’re too rough… It hurts…');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.action = 3;
      text(' ');
      s.arousal -= 2;
      text(' ');
      s.masterlove -= 6;
      text(' ');
      s.happiness -= 5;
      text(' ');
      s.aggroround += 1;
      text(' ');
      s.humiliation += 2;
      text(' ');
      s.pain += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 20 && s.willpower <= 69) {
      text(' ');
      if (s.aggroround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'Your aggressive attack causes her to stiffen up completely for a couple of seconds, before pushing you away. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "She yelps from shock and freezes in response to your abusive attack. It takes a couple of seconds before she's able to act, and it is with a surprisingly strong push that she aborts your attempt at violating her.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "She's overwhelmed by humiliation and disgust but can't find the strength to immediately push you away. It takes the girl over 15 agonizing seconds before her primal instincts kick in, and her thrust startles you with a surprising amount of power.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('After a couple of startled yelps, ');
          show(s.girlname, '$girlname');
          text(
            ' finds the strength to free herself, making your sadistic molestation last for only a couple of seconds. ',
          );
        }
        html('<br><br>');
        if (s.masterlove <= 29) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('What the hell do you think you’re doing?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Hey, asshole, what the fuck are you trying to do?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Just fucking leave me alone! I’ll scratch your eyes out next time you try something like that!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Are you fucking serious? I’m not your toy!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Get away from me, you monster!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 30) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('What the hell man? Please, don’t be so fucking rough!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Please! What the hell are you doing?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I don’t want to do this! Just, leave me alone, please!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Hey, stop it! I’m not a toy! And I'm certainly not your sex slave!");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('If you want to rape someone, just go to the taverns instead, okay? Don’t do it to me!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        el('b', {}, () => {
          el('em', {}, () => {
            html('<br><br>');
            show(s.girlname, '$girlname');
            text(
              ' refuses to let you treat her like this! The girl’s WILLPOWER has to be lower if you want to continue abusing her.',
            );
          });
        });
        text(' ');
        s.action = 0;
        text(' ');
        s.happiness -= 4;
        text(' ');
        s.masterlove -= 7;
        text(' ');
        s.scarefactor += 2;
        text(' ');
      }
      text(' ');
      if (s.aggroround === 1 && s.action14b === true) {
        text(' ');
        if (s.descroll <= 2) {
          text('Despite an earlier show of arousal, ');
          show(s.girlname, '$girlname');
          text(
            ' gives you a disapproving look that signals the end of your abusive rape fantasy. She frees herself a second later and says:',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(' All traces of sexual arousal are gone from ');
          show(s.girlname, '$girlname');
          text(
            ', instead replaced by discomfort and uneasiness. It only takes a couple of seconds before she removes herself from your grip and says:',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'Uneasiness and discomfort suddenly replace the kinky thing you had going with the girl, probably because you pushed it a bit too far. A surprisingly strong thrust from your rape-fantasy victim signals that the act is over. ',
          );
        }
        text(' ');
        if (s.masterlove <= 29) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('I don’t wanna do this anymore, okay? Can’t we just do something nicer instead?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('No… fuck, this doesn’t feel right. Don’t touch me like that again, okay?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('You’re too fucking rough and I don’t like it, okay?');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Hey, you’ve gone too far! Know your fucking limits, okay? ');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('You’re ');
              if (s.willpower >= 55) {
                text('fucking');
              }
              text(' insane! That really hurt!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 30) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('What the hell man? Please, don’t be so fucking rough! This is over now, okay.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('I… I don’t wanna do this anymore, okay?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Hey, hey, take it easy! You’re hurting me!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('No… I don’t feel comfortable doing this. Please respect that.');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('You’re too rough! Please, just go softer, okay?');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        el('b', {}, () => {
          el('em', {}, () => {
            html('<br><br>');
            show(s.girlname, '$girlname');
            text(' has reached her limit and will not accept any more abusive fantasies from you!');
          });
        });
        text(' ');
        s.scarefactor += 1;
        text(' ');
        s.happiness -= 1;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.arousal -= 2;
        text(' ');
      }
      text(' ');
      s.action = 0;
      text(' ');
      s.refuse3 = true;
      text(' ');
      s.arousal -= 3;
      text(' ');
      s.humiliation += 2;
      text(' ');
      s.pain += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 70 && s.masterlove <= 39) {
      text(' ');
      if (s.aggroround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'You’re met by an angry stare for a couple of seconds before she lands a hard slap right in your face. You’re startled for a brief moment, enabling the girl to roll aside and free herself from your grip.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Right after you've positioned yourself in front of her, the girl gives you a well-placed low blow with her knee, making you completely paralyzed as the pain jolts from your balls and spreads all over your body. You roll away, holding your aching genitals and shouting out in anger and pain. ",
          );
          show(s.girlname, '$girlname');
          text(' responds with a cocky voice: ');
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            ' You become paralyzed by a well-placed elbow after just after a few seconds, a hit that effectively ends the molestation for now. <br>' +
              '<br>You back away in pain as the girl shouts out: ',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            " However, you don't get to enjoy her body for longer than a couple of seconds. A determined push effectively ends the molestation, and the girl's angry shouts tell you that a new attempt is out of the question: ",
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Get your fucking hands off me!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Don’t fucking touch me again, you monster!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('You disgusting');
            if (s.masterage >= 46) {
              text(', old');
            }
            text(' perv! I don’t want your filthy hands on my body!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Don’t do that again, or I’ll fucking kill you!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('You fucking asshole! Next time, I won’t let you get off so easy!');
          }
          text(' ');
        });
        text(' ');
        if (s.descroll <= 3) {
          html("<br><br> You've sustained injuries from the unexpected attack ");
          el('b', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('(Health -2)!');
              s.masterhealth -= 2;
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('(Health -2)!');
              s.masterhealth -= 2;
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('(Health -1)!');
              s.masterhealth -= 1;
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('(Health -2)!');
              s.masterhealth -= 2;
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('(Health -3)!');
              s.masterhealth -= 3;
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        el('b', {}, () => {
          el('em', {}, () => {
            html('<br><br>');
            show(s.girlname, '$girlname');
            text(
              ' refuses to let you treat her like this! The girl’s WILLPOWER has to be lower if you want to continue abusing her.',
            );
          });
        });
        text(' ');
        s.masterlove -= 8;
        text(' ');
        s.happiness -= 4;
        text(' ');
        s.scarefactor += 2;
        text(' ');
      }
      text(' ');
      if (s.aggroround === 1 && s.action14b === true) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            "Unfortunately, the sexual enticement has faded, and she's no longer interested in letting you dominate her.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(" By now, you've reached a point where ");
          show(s.girlname, '$girlname');
          text(
            ' no longer feels interested in letting you dominate her, and the earlier sexual enticement has transformed into a tense awkwardness. She wiggles herself free from your grip and says: ',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('However, ');
          show(s.girlname, '$girlname');
          text(
            " is no longer interested, as you've managed to scare her by pushing your fantasies a bit too far. She shoves you away and shouts out: ",
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('No… No, this isn’t right.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Hey, you’re fucking hurting me! Stop it!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Ehhh… No, this doesn’t feel right.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Hey, stop rushing it! It fucking hurts!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('I’ve had enough! You’re a bit too much, man!');
          }
          text(' ');
        });
        html(
          ' <b><em><br><br>' +
            'Rough play is out of the question for now. The girl’s WILLPOWER has to be lower if you want to continue dominating her.</em>' +
            '</b> ',
        );
        s.masterlove -= 2;
        text(' ');
        s.happiness -= 2;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
      s.action = 0;
      text(' ');
      s.refuse3 = true;
      text(' ');
      s.arousal -= 3;
      text(' ');
      s.humiliation += 2;
      text(' ');
      s.pain += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 70 && s.masterlove >= 40) {
      text(' ');
      if (s.aggroround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'She tries to follow your lead for a short moment, but the abusiveness quickly turns her off. A determined push effectively ends the act, and she looks at you with anger:',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('Initially, you succeed in startling ');
          show(s.girlname, '$girlname');
          text(', but she quickly regains the ability to act and pushes you away.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'Your superior physique quickly thwarts an attempt to meet you halfway by acting back with the same intensiveness. The girl succeeds in breaking free after less than 30 seconds, however, infused by both determination and panic. ',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text("You're only able to take advantage of her body for a couple of seconds before she pushes you away. ");
          show(s.girlname, '$girlname');
          text(' is not up to this at all, and gives you an angry look as she says: ');
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("No… No, this isn’t right! I'm done!");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Hey, you’re fucking hurting me! Stop it!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("Ehhh… No, this doesn’t feel right. I'm done, okay.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Hey, stop it! It fucking hurts!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('What the hell are you doing?');
          }
          text(' ');
        });
        text(' ');
        el('b', {}, () => {
          el('em', {}, () => {
            html('<br><br>');
            show(s.girlname, '$girlname');
            text(
              ' is determined. Rough play is out of the question. The girl’s WILLPOWER has to be lower if you want to continue dominating her.',
            );
          });
        });
        text(' ');
        s.masterlove -= 3;
        text(' ');
        s.happiness -= 5;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      html('<br><br>');
      if (s.aggroround === 1 && s.action14b === true) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            'The enticement is gone. She tries one more time to embrace the submissive state she needs to be in but fails to connect to the arousal she felt before. The girl wiggles herself free and utters:',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(' All of a sudden, ');
          show(s.girlname, '$girlname');
          text(
            " shakes her head and starts to wiggle herself free. She's determined enough to succeed and creates a safe distance between the two of you before uttering: ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(' Suddenly out of nowhere, ');
          show(s.girlname, '$girlname');
          text(
            " deals a severe blow to your chest. The strike isn't strong enough to inflict injuries but succeeds in making you stumble backward, gasping from shock and pain. You've managed to startle ",
          );
          show(s.girlname, '$girlname');
          text(
            ' with your rudeness, and she shakes her head when you look at her for an explanation to why she hit you. ',
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Enough! Okay? ');
            if (s.descroll >= 4) {
              text("And why are you looking at me like that? It's your own fault!");
            }
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Hey, you’re fucking hurting me! Stop it! ');
            if (s.descroll >= 4) {
              text('And yeah, you deserved that.');
            }
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Ehhh… No, this doesn’t feel right.');
            if (s.arousal >= 1) {
              text(' I’d prefer if we’d take it more gently, okay?');
            }
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('I don’t like it, okay? You’re too… violent.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('I… I just don’t feel comfortable, okay? Please, respect that!');
          }
          text(' ');
        });
        text(' ');
        el('b', {}, () => {
          el('em', {}, () => {
            html('<br><br>');
            show(s.girlname, '$girlname');
            text(' has made up her mind – she won’t allow any more domination games for now!');
          });
        });
        text(' ');
        s.masterlove -= 1;
        text(' ');
      }
      text(' ');
      s.action = 0;
      text(' ');
      s.pain += 1;
      text(' ');
      s.stress += 1;
      text(' ');
      s.humiliation += 3;
      text(' ');
      s.refuse3 = true;
      text(' ');
      s.arousal -= 3;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      if (s.aggroround === 0) {
        text(' ');
        s.action14b = true;
        text(' ');
        if (s.descroll === 1) {
          text(
            'She’s turned on by the brutality in your actions and assumes a submissive posture that urges you to continue degrading her.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "You smile as you feel excited tremors rocking the girl's body in response to your brutal manners. This is something she obviously enjoys!",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "She smiles back at you with excited fear. You've managed to entice her, and she's eagerly waiting for what's coming up next.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Her response is a mix of fear and lust - there's something in your brutality that has really turned her on, and she's looking back at you with excited eyes. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggroround === 1 && s.action14b === false) {
        text(' ');
        if (s.action14 === true) {
          text('This time, you succeed in enticing ');
          show(s.girlname, '$girlname');
          html(' with your aggressiveness rather than making her more uncomfortable. <br><br>');
          s.action14 = false;
        }
        text(' ');
        if (s.descroll <= 2) {
          text("The fear you've noticed before is gone, replaced by a growing sense of submissive arousal. ");
        }
        text(' ');
        if (s.descroll === 3) {
          text('Your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            ' enters a more active stance after a moment of unresponsiveness, in which she’s genuinely enjoying herself, as a raw and masculine power dominates her.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'All earlier emotions of fear and resistance are now completely gone. She’s breathing heavily and utter excited moans, propelled by a submissive arousal that slowly builds up inside her.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.aggroround === 1 && s.action14b === true) {
        text(' ');
        if (s.descroll <= 2) {
          text('By now, feelings of submissive arousal and lust entwine ');
          show(s.girlnames, '$girlnames');
          text(' mind. The girl’s entire body begs you to take command and fuck her hard. ');
          if (s.arousal < t.sedarousalcap) {
            s.arousal += 2;
          }
          if (s.likesadist <= 19) {
            s.likesadist += 1;
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text('Your prolonged brutality turns ');
          show(s.girlname, '$girlname');
          text(
            " into a purring pussycat. She's moaning from pleasure and responds with sexual eagerness to every rough touch you bless her with. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('You manage to entice ');
          show(s.girlname, '$girlname');
          text(
            ' in a way that makes her totally submissive and compliant enough to be dominated. She responds with eager lustfulness and almost begs you to take her harder.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.skillroll <= 5 && s.bondskill <= 69) {
        html('<br><br>Your <strong>Bondage skill (+1)</strong> has increased!');
        s.bondskill += 1;
      }
      text(' ');
      s.action = 3;
      text(' ');
      s.aggroround += 1;
      text(' ');
      if (s.arousal < t.sedarousalcap) {
        s.arousal += 2;
      }
      text(' ');
      s.pain += 1;
      text(' ');
      s.humiliation += 1;
      text(' ');
      if (s.arousal <= 0) {
        s.arousal = 2;
      }
      text(' ');
      if (s.skillroll <= 3) {
        s.likesadist += 1;
      }
      text(' ');
      if (s.likesadist <= 19) {
        s.likesadist += 1;
      }
      text(' ');
      s.refuse1 = false;
      text(' ');
      s.refuse2 = false;
      text(' ');
      s.refuse3 = false;
      text(' ');
      s.refuse4 = false;
      text(' ');
      s.refuse7c = false;
      text(' ');
      s.refuse8 = false;
      text(' ');
      s.refuse10 = false;
      text(' ');
    }
    text(' ');
    s.talkround = 0;
    text(' ');
    s.action3 = false;
    text(' ');
  }
  text(' ');
  if (s.action4) {
    text(' ');
    if (s.caressround === 0) {
      text(' ');
      if (s.action === 0) {
        text(' ');
        if (s.body === 1) {
          text('You wrap your arms around ');
          show(s.girlnames, '$girlnames');
          text(
            " body and embrace it gently. It's so tiny it feels more like that of an adolescent girl than a young woman's. ",
          );
        }
        text(' ');
        if (s.body === 2) {
          text('You embrace ');
          show(s.girlnames, '$girlnames');
          text(
            ' slender body and hold it in your arms for a short while. You pat her shoulders and try your best to conjure a loving atmosphere between the two of you.',
          );
        }
        text(' ');
        if (s.body >= 3) {
          text('You wrap your arms around ');
          show(s.girlnames, '$girlnames');
          text(
            ' body and soak the smell and warmth of your female companion, while expressing your appreciative tenderness back in return to her.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action === 1) {
        text('You stop kissing ');
        show(s.girlname, '$girlname');
        text(' and decide to hug and caress her instead. ');
      }
      text(' ');
      if (s.action === 2) {
        text('You stop moving your tongue over ');
        show(s.girlnames, '$girlnames');
        text(' body and decide to embrace it instead. ');
      }
      text(' ');
      if (s.action === 3) {
        text(
          ' You decide to end the abuse and give the girl a friendly hug instead. Your hands are still moving over her private parts, but with a completely different kind of intensiveness that shows both respect and care. ',
        );
      }
      text(' ');
      if (s.action === 5) {
        text('You end the massage, turn ');
        show(s.girlname, '$girlname');
        text(' around, and embrace her body with a warm and sincere hug. ');
        s.massageround = 3;
        text(' ');
      }
      text(' ');
      if (s.action === 6) {
        text('You shift your focus away from ');
        show(s.girlnames, '$girlnames');
        text(' boobs and decide to envelop her body with your arms in a sincere and respectful hug. ');
      }
      text(' ');
      if (s.action === 7) {
        text('You wipe some pussy juice away from your chin, crawl up beside ');
        show(s.girlname, '$girlname');
        text(' and embrace her body with warm tenderness.  ');
      }
      text(' ');
      if (s.action === 8) {
        text('You let go of ');
        show(s.girlnames, '$girlnames');
        text(' ');
        show(s.pussypart, '$pussypart');
        text(' and wrap your arms around her body instead. ');
      }
      text(' ');
    }
    text(' ');
    if (s.caressround >= 1) {
      text(' ');
      if (s.body === 1) {
        text('You continue to stroke ');
        show(s.girlnames, '$girlnames');
        text(
          ' petite features and move your hands a bit more freely this time, letting them touch on everything from her neck down to her buttocks.',
        );
      }
      text(' ');
      if (s.body === 2) {
        text(' You continue to hold and caress ');
        show(s.girlnames, '$girlnames');
        text(
          ' slender body in a respectable, caring way, moving your hands over her neck, back, and butt, in an attempt to make her both comfortable and aroused.  ',
        );
      }
      text(' ');
      if (s.body >= 3) {
        text(' You continue to rub ');
        show(s.girlnames, '$girlnames');
        text(
          " back, but let your hands move a bit more freely this time, touching on all of her feminine aspects. However, you’re always displaying the fullest respect and never go beyond what's acceptable. ",
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance <= 0 && s.willpower <= 0) {
      text(' ');
      if (s.caressround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            "The girl stretches herself so that you're able to access her fully with your hands. But there’s no true pleasure or excitement coming from ",
          );
          show(s.girlname, '$girlname');
          text('. She’s holding her arms up and spreading her legs apart just out of obedience.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl responds by hugging you back. However, a second-long hesitation before wrapping her arms around you reveals that she’s doing it purely out of respect for her master and not from genuinely wanting intimacy with you.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl responds by wrapping her arms around you as well. Her expression lacks all signs of true excitement, however, and you suspect that she’s acting back out of obedience and not from real affection.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('Your obedient ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          html(' responds by giving you her fullest devotion and appreciation in return.<br><br>');
          if (s.descroll4 >= 2) {
            text(' ');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('I love you, ');
                show(s.callname, '$callname');
                text('. Thank you… ');
                if (s.masterlove >= 10 && s.scarefactor <= 1) {
                  text('for being so kind to me');
                } else {
                  text("for correcting me when I've been bad");
                }
                text('.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Are you happy with your slave, ');
                show(s.callname, '$callname');
                text('? ');
                if (s.age < 18) {
                  text("I know I'm very young, but I try my best to please you.");
                }
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I… I hope you’re satisfied with your ');
                if (s.body === 1) {
                  text('little');
                }
                text(' slave, ');
                show(s.callname, '$callname');
                text('?');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('What can I… do to please you, ');
                show(s.callname, '$callname');
                text('?');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('I hope I’ve done good today, ');
                show(s.callname, '$callname');
                text('?');
              }
              text(' ');
            });
            text(' ');
            if (s.masterlove <= 9 || s.scarefactor >= 4) {
              html('<br><br>Despite ');
              show(s.girlnames, '$girlnames');
              text(' affectionate words, you feel a strong sensation of hate and pain in her body.');
            }
            text(' ');
          }
          text('  ');
        }
        text(' ');
      }
      text(' ');
      if (s.caressround === 1 && s.action4b === false) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl remains stiff and uneasy, but she’s still not opposing you in any physical way. Her eyes are wide-open and she’s observing you carefully, ready to proceed with any commands you might order her to perform.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl strokes your back, ready to please you with whatever command you might throw at her. But there’s no genuine affection coming from your ',
          );
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(', only servitude and submissive obedience.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'She begins to caress your genitals while you’re holding her, telling you that she’s ready to serve you in any way imaginable, including your most depraved sexual fantasies. The girl’s touch is not genuinely affectionate, however, and you perceive a shiver of uneasiness in her breath.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('Your affectionate touch fails to arouse your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            ', as her posture grows more and more stiff. She remains ready to serve you, however, telling from her continued accessibility and submissive look.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.caressround === 1 && s.action4b === true) {
        text(' ');
        if (s.descroll === 1) {
          html(
            'Despite noticing that your embrace seems to be more than just a random hug, which causes a rise of uneasiness in the girl, she shows no signs of backing away. In fact, her devotion is still unyielding, and she assumes a more submissive role while stroking your genitals and talking words of affection: <br>' +
              '<br>',
          );
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('You want my ');
              if (s.age <= 18) {
                text('teenage');
              }
              text(' body to serve you, ');
              show(s.callname, '$callname');
              text('? ');
              if (s.body === 1) {
                text('You want my little mouth wrapped around your massive hardon, ');
                show(s.callname, '$callname');
                text('?');
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('You want me to make you feel relaxed, master? ');
              if (s.body === 1) {
                text('You want to… ravage my little body?');
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I… I’m ready to please you in any way you want, ');
              show(s.callname, '$callname');
              if (s.masterlove <= 9) {
                text(' (sobbing)');
              }
              text('.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('What can I… What can I do to please you, ');
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Mmm… ');
              show(s.callname, '$callname');
              text('… what is your wish? What do you wanna do with me? ');
              if (s.masterlove <= 9) {
                text('(Shivering sobs)');
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "The tenseness returns to the girl's body when she becomes aware of your intentions on taking this further than just a hug. Your ",
          );
          if (s.wsex >= 1) {
            text("wife's");
          } else {
            text("slave's");
          }
          text(
            ' servitude is stronger than her bodily integrity, however, and she remains buried in your bosom without any signs of backing away.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'Despite feeling uneasy over your invasive hands, the girl remains in position and buries her face even deeper into your muscular chest, ready to ride out whatever’s coming up next.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "The stiffness returns to her posture and you feel that she's worried about what your embrace might lead to, remembering how you've trained her to reach this state of obedience. But your slave’s obedience makes her stay in position, ready to soak whatever you might try next.",
          );
        }
        text(' ');
        s.action4b = false;
        text(' ');
      }
      text(' ');
      s.action = 4;
      text(' ');
      s.caressround += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 1 && s.willpower <= 39) {
      text(' ');
      if (s.caressround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'You get no positive response back. The girl remains still and refuses all eye contact as you try to gain her attention.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl turns stiff and unresponsive. There’s something that’s putting her off and you have trouble figuring out what it is. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl's not trying to resist you but doesn’t seem to find your embrace very appealing or pleasurable. She draws a deep breath and remains stiff and unresponsive.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "You get no response back – no objections, no eye contact, and not even a glimpse of an affectionate reply. The girl's probably too afraid to physically resist you, but not obedient enough to completely offer herself yet.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.caressround === 1 && s.action4b === false) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'Your embrace has become a bit too much by now and the girl seems very uneasy, trying fruitlessly to wiggle herself free. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl has become very uneasy by now and you notice an increase in both her heartbeat and breathing – caused by the growing fear of being trapped in your embrace.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('The girl finally makes eye contact with you, showing a growing sense of uneasiness and discomfort.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Your prolonged embrace has become too much for the girl to stand. It's making her very uncomfortable, and she utters in a trembling voice:",
          );
        }
        text(' ');
        if (s.descroll !== 2) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('What… What exactly is it that you want to do with me?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Are you done? Can I return to my… chores now?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("What exactly do you want from me? Please… I'm feeling a bit ill…");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Please… I’m feeling dizzy… Could we… do something else?');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Please, I’m not feeling alright. Can you please… can you please let go of me?');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.caressround === 1 && s.action4b === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'Your embrace becomes a bit too much and the earlier affection between you and the girl fades into an uneasy awkwardness.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'Your failure to understand the delicate signs of a young woman transforms your loving embrace into something awkward and uneasy. You’ve either touched her in the wrong way or held her a few seconds too long.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl smiles back at you, but it’s obvious that you’ve held her either a bit too hard or a few seconds too long, making the earlier affection fade into something that’s more uneasy than arousing. ',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'Despite your show of attentiveness, you fail to interpret the girl’s signs as she tries to increase her distance to you with a gentle nudge. A sense of uneasiness replaces the earlier affection when you unintentionally pull her back toward you, just a bit too rough for ',
          );
          show(s.girlname, '$girlname');
          text(' to appreciate. ');
          s.masterlove -= 1;
          text(' ');
        }
        text(' ');
        s.action4b = false;
        text(' ');
      }
      text(' ');
      s.action = 4;
      text(' ');
      s.kissround = 0;
      text(' ');
      s.arousal -= 2;
      text(' ');
      s.caressround += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 40) {
      text(' ');
      s.descroll2 = random(1, 5);
      text(' ');
      if (s.caressround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl immediately tries to wriggle herself free, not the least interested in becoming intimate with you.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'You’re allowed to hold the girl for five seconds before she breaks herself free from your embrace. She’s not interested in getting intimate with you!',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "However, the girl's very reluctant to let you hold her, and she breaks herself free from your embrace almost immediately.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'There’s no affectionate response from the girl at all, however, and she wiggles herself free from your embrace almost immediately. ',
          );
          show(s.girlname, '$girlname');
          text(', now noticeably uneasy, looks straight at you and says:');
        }
        html('<br><br>');
        if (s.masterlove <= 9) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Get your hands of me you fucking perv!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('What the fuck are you trying to do? I’ll never be your girlfriend!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Get your hands off me, asshole! I'm not your girlfriend, and I never will be.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('What the fuck are you trying to do? I hate you! Don’t touch me again!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('I know what this will lead to! Get your hands off me and never touch me again, okay!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10 && s.masterlove <= 74) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Please, I’m not interested. Get your hands off me.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('What… what are you doing?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Ehm, no, I’m not interested, okay? Please respect that.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I don’t want your hands on my body, okay?');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Get your hands off me, please!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 75) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Nahhh… Not now, dear. Okay?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("I feel a bit ill, dear. And you're holding me too tight.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Please, I'm too warm. I might have the chills…");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I'm feeling so tired… I'm just gonna lie down for a minute, okay.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("Honey, no. Please. You're holding me too tight.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.caressround === 1 && s.action4b === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            "A coldness seeps into your intimate embrace and effectively ends all affection and tenderness you felt earlier. You’ve probably held her a bit too hard or touched her on the wrong spot, causing an awkwardness that'll be hard to repair.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'One of your hands touches the girl just a bit too much or too hard on her butt, causing her to become upset and angry.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'Whatever the two of you had going on earlier is now gone – as your touch becomes a bit too much for the girl to stand.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'You fail to get the desired reaction when you accidentally push it too far, by touching the girl on a very intimate part of her body.',
          );
        }
        html('<br><br>');
        show(s.girlname, '$girlname');
        html(' breaks herself free but remains in your presence. <br><br>');
        if (s.descroll >= 2) {
          text(' ');
          if (s.masterlove <= 9) {
            text(' ');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Hey, don’t go there, mister. Don’t be such an asshole!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Are you serious? I don’t want your fucking hand there.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Hey, I gave you one fucking chance. And now you’ve lost it!');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('What the hell are you trying to do?');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Don’t go there, sir! I’m warning you!');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 10 && s.arousal <= 3) {
            text(' ');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Hey, stop it. I don’t want you there.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Hey, don’t poke around down there, please!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('What are you trying to do? Stop it!');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('I’m not okay with you touching me down there, okay!');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Stop it! You’ve gone too far!');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        s.action4b = false;
        text(' ');
      }
      text(' ');
      s.action = 0;
      text(' ');
      s.refuse4 = true;
      text(' ');
      s.kissround = 0;
      text(' ');
      s.arousal -= 3;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      if (s.caressround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text('The girl smiles back at you and seems to appreciate your caring touch. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "You're successful in getting the girl relaxed and feel how the last strands of tension leave her body. She hugs you back in response and smiles as you make eye contact with her.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'You feel how the girl becomes more and more relaxed after some initial tenseness, and she hugs you back with almost the same affection.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "You're able to rub away the last notions of tenseness in the girl’s worried shoulders. After a few seconds, she's hugging you back and seems to smile, obviously feeling both relaxed and happy about your act of kindness. ",
          );
        }
        text(' ');
        s.action4b = true;
        text(' ');
      }
      text(' ');
      if (s.caressround === 1 && s.action4b === false) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'This time, you succeed in getting the girl more relaxed and feel how her earlier coldness quickly dissipates. She even hugs you back in response.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'Your devotion finally bears fruit. The girl gives in to your tenderness and becomes more relaxed. A loud sigh signals her surrender before she rests her head against your chest, ',
          );
          if (s.masterlove <= 49) {
            text('obviously yearning for intimacy in this cold and unforgiving world');
          } else {
            text('obviously longing for some affection from her master');
          }
          text('.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl breathes loudly for a couple of seconds as you continue to hold her, despite showing obvious signs of discomfort earlier. Your devotion and tenderness have succeeded in relaxing her, however, and she's finally making an action of appreciation as she hugs you back.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'The awkward stiffness fades away after the girl chooses to succumb to your invitation of intimacy. She hugs you back and plants her face in your chest - but seems content in just staying in that position for now. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.caressround === 1 && s.action4b === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            "The girl gives you an affectionate look that shows her willingness to take this one step further. There's no mistake - you've succeeded in enticing the girl's yearning for intimacy, and you should choose your next step carefully. ",
          );
          if (s.arousal < t.sedarousalcap) {
            s.arousal += 1;
          }
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "A shiver of arousal reveals that she's becoming more and more turned on by your touch. It's clear that she's enjoying herself and occasional smiles and moans further expose her growing enticement. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl follows your lead and is surprisingly excited by now. She’s not stopping you when you get too intimate, obviously content with the direction things are going.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Your slithering hands make the girl shiver from excitement. There's also a glimpse of arousal in her eyes, telling you that she's become even more turned on by your loving touch. ",
          );
        }
        text(' ');
        s.action4b = false;
        text(' ');
      }
      text(' ');
      if (s.skillroll <= 5 && s.mastercharm <= 99) {
        html('<br><br>Your <strong>CHARISMA (+1)</strong> has increased!');
        s.mastercharm += 1;
      }
      text(' ');
      s.action = 4;
      text(' ');
      if (s.arousal < t.sedarousalcap) {
        s.arousal += 1;
      }
      text(' ');
      if (s.arousal <= -1) {
        s.arousal = 0;
      }
      text(' ');
      s.caressround += 1;
      text(' ');
      s.stress -= 1;
      text(' ');
      s.pain -= 1;
      text(' ');
      s.refuse1 = false;
      text(' ');
      s.refuse2 = false;
      text(' ');
      s.refuse3 = false;
      text(' ');
      s.refuse5 = false;
      text(' ');
      s.refuse6 = false;
      text(' ');
      s.refuse7 = false;
      text(' ');
      s.refuse7b = false;
      text(' ');
      s.refuse7c = false;
      text(' ');
      s.refuse8a = false;
      text(' ');
      s.refuse8 = false;
      text(' ');
      s.refuse9 = false;
      text(' ');
      s.refuse10 = false;
      text(' ');
    }
    text(' ');
    s.bodykissround = 0;
    text(' ');
    s.kissround = 0;
    text(' ');
    s.boobfondleround = 0;
    text(' ');
    s.lickround = 0;
    text(' ');
    s.talkround = 0;
    text(' ');
  }
}
