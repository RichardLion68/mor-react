// Migrated from Twine passage "RaanaLaraQuestDialogueV1696" (tags: nobr gray).
import { action, el, html, include, popup, replace, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaLaraQuestDialogueV1696', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraQuestDialogueV1696() {
  t.lqview = setup.raanaLaraQuestViewV1696();
  if (t.lqview === 'proposal') {
    html(
      ' <strong>Lara:</strong> <em>' +
        'I have to admit, you know how to fight. But even that beast was easy prey. Five against one, after all.</em>' +
        '<br><br><em>' +
        "I have a proposition for you. I've realized I won't get out of this situation easily, and what I left behind is of no use to me anymore. Set me free, and I'll take you to where I hid the real treasure of the Urban Titans.</em>" +
        '<br><br>',
    );
    action('Set her free.', () => {
      setup.raanaLaraQuestChooseV1696('free');
      replace('#raana-lara-quest-dialogue-v1696', () => {
        include('RaanaLaraQuestDialogueV1696');
      });
      replace('#raana-lara-art-v16116', () => {
        include('RaanaLaraNegotiationArtV16116');
      });
      replace('#raana-lara-exit-v16116', () => {
        include('RaanaLaraNegotiationExitV16116');
      });
    });
    html('<br>');
    action('Refuse.', () => {
      setup.raanaLaraQuestChooseV1696('counter');
      replace('#raana-lara-quest-dialogue-v1696', () => {
        include('RaanaLaraQuestDialogueV1696');
      });
      replace('#raana-lara-art-v16116', () => {
        include('RaanaLaraNegotiationArtV16116');
      });
      replace('#raana-lara-exit-v16116', () => {
        include('RaanaLaraNegotiationExitV16116');
      });
    });
    html('<br>');
  } else if (t.lqview === 'counter') {
    html(
      ' <strong>Lara:</strong> <em>' +
        "Fine. I'll tell you anyway, if you release me from slavery and take me in as your servant. But I don't want to waste my time doing household chores. I want to train, to become a better swordswoman. And I want to fight real opponents, not some worthless street bandits.</em>" +
        '<br><br>',
    );
    el('div', { class: 'raana-lara-choice-list-v16118' }, () => {
      action('Keep her as your slave because you love her.', () => {
        setup.raanaLaraQuestChooseV1696('love');
        replace('#raana-lara-quest-dialogue-v1696', () => {
          include('RaanaLaraQuestDialogueV1696');
        });
        replace('#raana-lara-art-v16116', () => {
          include('RaanaLaraNegotiationArtV16116');
        });
        replace('#raana-lara-exit-v16116', () => {
          include('RaanaLaraNegotiationExitV16116');
        });
      });
      html('<br>');
      action('Scold her and force her to reveal the location.', () => {
        setup.raanaLaraQuestChooseV1696('willpower');
        replace('#raana-lara-quest-dialogue-v1696', () => {
          include('RaanaLaraQuestDialogueV1696');
        });
        replace('#raana-lara-art-v16116', () => {
          include('RaanaLaraNegotiationArtV16116');
        });
        replace('#raana-lara-exit-v16116', () => {
          include('RaanaLaraNegotiationExitV16116');
        });
      });
      html('<br>');
      action('Grab her by the hair, force her to kneel and demand the location.', () => {
        setup.raanaLaraQuestChooseV1696('dominant');
        replace('#raana-lara-quest-dialogue-v1696', () => {
          include('RaanaLaraQuestDialogueV1696');
        });
        replace('#raana-lara-art-v16116', () => {
          include('RaanaLaraNegotiationArtV16116');
        });
        replace('#raana-lara-exit-v16116', () => {
          include('RaanaLaraNegotiationExitV16116');
        });
      });
      html('<br>');
      action('Agree to let her work for you as a mercenary.', () => {
        setup.raanaLaraQuestChooseV1696('mercenary');
        replace('#raana-lara-quest-dialogue-v1696', () => {
          include('RaanaLaraQuestDialogueV1696');
        });
        replace('#raana-lara-art-v16116', () => {
          include('RaanaLaraNegotiationArtV16116');
        });
        replace('#raana-lara-exit-v16116', () => {
          include('RaanaLaraNegotiationExitV16116');
        });
      });
      html('<br>');
      action("Accept her proposal, but make no promises. She'll work wherever you assign her.", () => {
        setup.raanaLaraQuestChooseV1696('neutral');
        replace('#raana-lara-quest-dialogue-v1696', () => {
          include('RaanaLaraQuestDialogueV1696');
        });
        replace('#raana-lara-art-v16116', () => {
          include('RaanaLaraNegotiationArtV16116');
        });
        replace('#raana-lara-exit-v16116', () => {
          include('RaanaLaraNegotiationExitV16116');
        });
      });
      html('<br>');
    });
    el('div', { id: 'raana-lara-spoilers-v16106' }, () => {
      action('Spoilers', () => {
        text(' ');
        s.tutorial = 16113;
        text(' ');
        popup('QuestTexts');
        text(' ');
      });
    });
  } else if (t.lqview === 'love_fail') {
    html(" <strong>Lara:</strong> <em>Love? You don't even know what that word means. Fuck you.</em><br><br>");
    action('Continue.', () => {
      setup.raanaLaraQuestChooseV1696('retry');
      replace('#raana-lara-quest-dialogue-v1696', () => {
        include('RaanaLaraQuestDialogueV1696');
      });
      replace('#raana-lara-art-v16116', () => {
        include('RaanaLaraNegotiationArtV16116');
      });
      replace('#raana-lara-exit-v16116', () => {
        include('RaanaLaraNegotiationExitV16116');
      });
    });
    html('<br>');
  } else if (t.lqview === 'willpower_fail') {
    html(
      ' <strong>Lara:</strong> <em>' +
        "Is that supposed to intimidate me? I've killed men far more frightening than you. Fuck off.</em><br>" +
        '<br>',
    );
    action('Continue.', () => {
      setup.raanaLaraQuestChooseV1696('retry');
      replace('#raana-lara-quest-dialogue-v1696', () => {
        include('RaanaLaraQuestDialogueV1696');
      });
      replace('#raana-lara-art-v16116', () => {
        include('RaanaLaraNegotiationArtV16116');
      });
      replace('#raana-lara-exit-v16116', () => {
        include('RaanaLaraNegotiationExitV16116');
      });
    });
    html('<br>');
  } else if (t.lqview === 'dominant_fail') {
    html(
      ' Lara breaks free from your grip.<br><br><strong>Lara:</strong> <em>' +
        "Try that again and I'll break your fucking fingers.</em><br><br>",
    );
    action('Continue.', () => {
      setup.raanaLaraQuestChooseV1696('retry');
      replace('#raana-lara-quest-dialogue-v1696', () => {
        include('RaanaLaraQuestDialogueV1696');
      });
      replace('#raana-lara-art-v16116', () => {
        include('RaanaLaraNegotiationArtV16116');
      });
      replace('#raana-lara-exit-v16116', () => {
        include('RaanaLaraNegotiationExitV16116');
      });
    });
    html('<br>');
  } else if (t.lqview === 'love') {
    html(
      ' <strong>Lara:</strong> <em>' +
        "Love? I've heard that word before. Men have promised me everything in its name, and I've used it to take everything from them. I don't love you, nor do I have any interest in loving you. But you've treated me reasonably well. If I take you to the treasure and you find it worth your while, would you reconsider setting me free?</em>" +
        '<br><br><em>I need to find a way out of this.</em><br><br><div class="gray">' +
        'Lara tells you that the key is in the old Urban Titan hideout in South Redhaven.</div>',
    );
  } else if (t.lqview === 'willpower') {
    html(
      ' <strong>Lara:</strong> <em>' +
        'Fuck you, you arrogant bastard. You think owning me makes you better than me?</em><br><br>' +
        'Lara clenches her jaw, then reluctantly lowers her head.<br><br><em>' +
        "Fine. I'll take you to the treasure. As you command, Master.</em><br><br><em>" +
        'Like hell I\'ll submit to you, you bastard.</em><br><br><div class="gray">' +
        'Lara tells you that the key is in the old Urban Titan hideout in South Redhaven.</div>',
    );
  } else if (t.lqview === 'dominant') {
    html(
      ' <strong>Lara:</strong> <em>Get your fucking hands off me, you piece of shit!</em><br><br>' +
        'Lara stops resisting. She lowers her head and begins to tremble, pretending to be frightened.<br>' +
        "<br><em>All right... I'll take you to the treasure. Please, let me go.</em><br><br><em>" +
        "You fucking idiot. If you really think you've scared me, you have no idea who the real danger is.</em>" +
        '<br><br><div class="gray">' +
        'Lara tells you that the key is in the old Urban Titan hideout in South Redhaven.</div>',
    );
  } else if (t.lqview === 'mercenary') {
    html(
      ' <strong>Lara:</strong> <em>' +
        "Then we have a deal. Give me worthy opponents and pay me what I'm worth, and my blades are yours.</em>" +
        '<br><br><div class="gray">' +
        'Lara tells you that the key is in the old Urban Titan hideout in South Redhaven.</div>',
    );
  } else if (t.lqview === 'neutral') {
    html(
      ' <strong>Lara:</strong> <em>' +
        "Of course. You couldn't give me that much, could you? Fine. At least I won't be a fucking slave anymore. We have a deal.</em>" +
        "<br><br><em>Selfish bastard. I'll find a way to get what I want anyway.</em><br><br>" +
        '<div class="gray">' +
        'Lara tells you that the key is in the old Urban Titan hideout in South Redhaven.</div>',
    );
  } else if (t.lqview === 'free') {
    html(
      ' <strong>Lara:</strong> <em>Then we have a deal.</em><br><br><div class="gray">' +
        'Lara tells you that the key is in the old Urban Titan hideout in South Redhaven.</div>',
    );
  }
}
