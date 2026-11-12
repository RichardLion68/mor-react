// Migrated from Twine passage "DeepPlead".
import { el, html, random, s, show, text } from '../../api';

export const meta = { name: 'DeepPlead', tags: [] };

export default function p_DeepPlead() {
  s.action4 = false;
  text(' ');
  s.action5 = false;
  text(' ');
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 5);
  text(' ');
  if (s.willpower <= 39) {
    text(' ');
    if (s.deeptime >= 1) {
      text(' ');
      if (s.descroll === 1) {
        show(s.girlnames, '$girlnames');
        text(
          ' suddenly seized by uncontrollable nausea and expels your shaft. The girl coughs violently and covers your legs with a coat of saliva as her throat tries to get rid of all the built up mucus. ',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('In a show of despair and nausea, ');
        show(s.girlname, '$girlname');
        text(" manages to gather all her strength and push herself free from the shaft that's choking her.");
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'The girl begins to shiver uncontrollably and ejects your cock together with a splash of saliva. Mucus continues to stream down over her body as she looks up at you:',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        show(s.girlname, '$girlname');
        text(
          ' frees herself from your cock after twisting her body around in a bout of panic. She looks up at you with terror and disgust. ',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('After a show of panicked flailing, ');
        show(s.girlnames, '$girlnames');
        text(
          " throat throws up your cock together with a splash of saliva that streams down over her body. It's a sight of total degradation. She's covered by strings of mucus as she looks up at you with submissive eyes:",
        );
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('No, please ');
          show(s.callname, '$callname');
          text(", I can't take this. ");
          if (s.age <= 19 && s.masterage >= 40 && s.willpower >= 20 && s.masterlove <= 30) {
            text("It's too disgusting having your old drumstick down my throat like that.");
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
          text("Please... Can't we just stop...? It’s so disgusting! ");
          if (s.body === 1) {
            text("I'm just a young girl… You… Why are you doing this to me?");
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
          text("This is so disgusting. I'm gonna puke if we don't stop. Please, ");
          show(s.callname, '$callname');
          text('?');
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
          text("I can't.... I can’t continue. Please... can't we stop? ");
          if (s.body === 1) {
            text("I… I'm too young to handle a man's thing like this… (Cough)");
          }
        });
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Please ');
          show(s.callname, '$callname');
          text("! I feel really ill. I can't take your cock down my throat like this... Please… Please can't we stop?");
        });
      }
      text(' ');
    } else {
      html(" Sweat and saliva completely cover the girl's face. She looks at you with sad, misery eyes. <br><br>");
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text("(Sobbing) I've… I've had enough… Please, please, can't we do something else? I beg you!");
        }
        text(' ');
        if (s.descroll2 === 2) {
          text("I can't do this anymore. It's too disgusting. Please!");
        }
        text(' ');
        if (s.descroll2 === 3) {
          text("I'm sorry, ");
          show(s.callname, '$callname');
          text(", but my throat can't (Coughing) it can't take your cock like this. I'll suffocate!");
        }
        text(' ');
        if (s.descroll2 === 4) {
          if (s.body === 1) {
            text(
              "How can you do this to me? I'm too… I'm too young for this! You'll kill me if you shove it down there again. Please, ",
            );
            show(s.callname, '$callname');
            text('!');
          } else {
            text("I beg you, I can't do this… I just can't. Please!");
          }
        }
        text(' ');
        if (s.descroll2 === 5) {
          text("I'm begging you! No more. I'll do anything. Just let me go!");
        }
        text(' ');
      });
      text(' ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(' pleads for you to stop! How do you respond?');
    });
    text(' ');
  }
}
