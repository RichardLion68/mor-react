// The Spyder as a household member: her Background (Talk > Ask > Background?) and Hopes and dreams, written for each of her four motives.
// Drawn by GirlHistory (girlid 57) in the same three-page layout the other named characters use (Disposition 20 / 30 / 60 unlock pages 1 / 2 / 3).
// Her name and motive come from the arc (lib/spy-spyder.ts). Edit the text freely: one block per motive below.
import { html, link, s, t } from '../api';
import { arc, type MotiveKey } from './spy-spyder';

interface Story {
  /** page 1, page 2, page 3: HTML. `n` = her first name, `l` = her family name. */
  pages: [string, string, string];
  hopes: string;
}

const q = (n: string, text: string) => `<br><strong>${n}:</strong> <em>${text}</em><br><br>`;

function stories(n: string, l: string, paymaster: string): Record<MotiveKey, Story> {
  return {
    // ---------------------------------------------------------------- the Republic's agent
    republic: {
      pages: [
        ` ${n} ${l} was a clerk's daughter from the Republic's records office, and she was recruited by the Chancellor's intelligence service before she was twenty. She had no family name worth mentioning and no money, only a memory that never let go of a page once she had read it. <br><br>` +
          " The service gave her what nothing else in the city had: a purpose, a desk with a lock, and a reason to read other people's letters. She was very good at it, and that was the trouble. The better she was, the further she was sent from anyone who might have become a friend. " +
          q(
            n,
            "People imagine spies are brave. We are mostly patient. I read, I remember, and I wait for someone to say the one sentence they should not have said. That's all. It's a clerk's talent. I simply never stopped being a clerk.",
          ),
        ` The Spyder was never a person in the Republic's files, only a method: a name the service gave to its most careful field network so that no single agent could be blamed for what it did. ${n} built it, then became it. She turned informants into couriers, couriers into friends, and friends into lists, and she was careful never to hold more than one thread at a time. <br><br>` +
          ` When the Chancellor decided that your household had grown too large to be left unwatched, ${n} was given the file. She did not mind. You were an interesting problem, she says, and interesting problems are rare. ` +
          q(
            n,
            "I studied you the way I'd study a new coin. Where it was struck, who handled it, how much it was worth. You surprised me twice. That is two more times than most people manage.",
          ),
        ` What the service never told her is that it does not retrieve its people. When you took her, no message came, no offer to buy her back, nothing. The Republic wrote her off the same morning, and she knows it. <br><br>` +
          ` She does not say it aloud. But she has stopped checking the window for a signal that was never going to come, and she has started, very carefully, to wonder what she would be if she were not somebody's tool. ` +
          q(
            n,
            "You will notice I'm not angry at them. I'm too well trained for that. But I did expect a letter. Even a cold one. A line that said, you were useful. They never wrote it, and I find I mind that more than the cell.",
          ),
      ],
      hopes: ` <strong>${n}:</strong> <em>I want to be a person who isn't read. For six years I knew every secret in the Republic and not one of them was mine. <br><br> If I'm to stay here, then let me be useful in a way I choose. Give me the network. Not as a prisoner, as a colleague. I will make it better than the one I was built to destroy. <br><br> And, one day, I'd like to read something that was written to me. Not about me. To me.</em>`,
    },
    // ---------------------------------------------------------------- paid by a rival power
    faction: {
      pages: [
        ` ${n} ${l} was never loyal to a flag. She was born to a family of traders who worked three borders and trusted none of them, and she learned early that the person who writes the contract controls the war. She sold her first piece of information at fourteen, and she has been selling it, to better and better buyers, ever since. <br><br>` +
          ` ${paymaster} found her when they needed someone who could blind your network without leaving a trail back to them. They paid well, in advance, and never asked how. ` +
          q(
            n,
            "A mercenary sells a sword. I sell the place where the sword will be a week from now. It's cleaner, and it pays better, and nobody ever sends their relatives to avenge a man I only talked to.",
          ),
        ` As the Spyder she kept one rule: she was never present for anything that could be called violence. Poached contacts, false leads, a trap here and there; always something that could be mistaken for bad luck. Her people did the shouting, and she kept the books. <br><br>` +
          ` Your household became her best contract in years, mostly because you refused to behave the way her employers' maps said you would. She grew to respect the network you built, grudgingly, the way a locksmith respects a good lock. ` +
          q(
            n,
            `${paymaster} said you would panic and bury your spies in the first month. You did not. You built more of them, and you listened to them. Do you know how rare it is to be paid to destroy someone who deserves to win?`,
          ),
        ` When she was taken, ${paymaster} did not come for her. They sent a very polite message to the intermediary, disavowing any knowledge, and her accounts were closed by the next evening. <br><br>` +
          ` She keeps one rule for betrayal: it is only a surprise the first time. She has not forgiven them, and she has not told you what she knows about them. Not yet. ` +
          q(
            n,
            "You must understand: I don't want revenge. Revenge is an emotion and emotions are expensive. What I want is leverage. And I find, to my surprise, that the person with the most to offer me in exchange is the one who caught me.",
          ),
      ],
      hopes: ` <strong>${n}:</strong> <em>A fair price, honestly. Everyone I've worked for treated me as a cost to be minimised. <br><br> If I'm going to be owned, let me at least be owned by someone who understands what I am worth. Set the terms. Keep them. I will give you more than I ever gave ${paymaster}. <br><br> And if you ever find yourself in need of someone to be your eyes in their court, I know exactly whom to start with.</em>`,
    },
    // ---------------------------------------------------------------- independent broker
    broker: {
      pages: [
        ` ${n} ${l} grew up in the back rooms of a market that sold nothing visible. Her mother ran a quiet counting-house for people who could not be seen near a bank, and ${n} learned arithmetic by tallying other people's debts and shame. She understood very young that a secret is worth more than money, because money can be counted and a secret can be used twice. <br><br>` +
          ` She never joined a faction, a guild or a house. She sold to all of them, which meant that all of them needed her alive. ` +
          q(
            n,
            "Loyalty is a luxury for people who can afford to be wrong. I can't. So I sell to whoever pays, and I tell them all the same thing: I keep what I've been told and I keep what I know about you. That's the arrangement. It has kept me alive for fifteen years.",
          ),
        ` The Spyder began as a joke, a name for the woman who kept turning up wherever something was about to happen. By the time anyone was frightened of it, it was already the best-informed name in the city. She never fought anyone. She just made it expensive to ignore her, and cheap to listen. <br><br>` +
          ` Your household first interested her as a customer. When you started building your own network, you became a competitor, and a competitor who paid well is a rare thing. She leaned on your agents to see what they would do. ` +
          q(
            n,
            "I tested you the way I test everyone. I pushed, and I watched which of your people broke and which of them bent. You had very few who broke. Whoever picked them knew what they were doing. I've been curious about that person ever since.",
          ),
        ` What she has never told anyone is that every secret she has sold has cost her something. She remembers each one, who it ruined, and who it saved. She does not call it guilt. She calls it inventory. <br><br>` +
          ` She is not used to having an owner, and she has not decided yet whether you are one. She watches you the way she has watched every customer, only now, for the first time, there is nobody to sell what she learns to. ` +
          q(
            n,
            "I have a great deal of information on a great many people. I find myself in the odd position of having no one to sell it to. You'll forgive me if I take a little while to work out what that makes me.",
          ),
      ],
      hopes: ` <strong>${n}:</strong> <em>A place that doesn't want to buy me. <br><br> Everyone I've ever dealt with saw a ledger with a pretty face. I'd like, for once, to be asked something that has nothing to do with what I know. <br><br> And if I'm to be useful, I'd rather it was to someone I've chosen. You could do worse. Frankly, you could do a great deal worse.</em>`,
    },
    // ---------------------------------------------------------------- the last of a ruined house
    house: {
      pages: [
        ` ${n} ${l} was born into a noble house that no longer appears in the registers. When she was nine, her family was broken in a single season: the lands were seized, the accounts opened, and everyone who had profited from it was rewarded for their vision. Her father did not survive the winter. <br><br>` +
          ` She was raised by an old servant who had kept the house's papers hidden in a sewing basket, and she learned to read from the ledgers of the people who had ruined her. She has never forgotten a single name in them. ` +
          q(
            n,
            "They tell you grief fades. It doesn't. It becomes a list. I knew every name and every sum before I was twelve. It was the only thing I owned that nobody could confiscate.",
          ),
        ` The Spyder was how she paid the debt, a little at a time. She built her network out of people who had been wronged by the same families, and she repaid each of them in the only currency she had: information. She was patient. She waited years for a single signature. <br><br>` +
          ` Your household appeared in her ledgers as one more profiteer on the list: a name with a fortune that had grown while hers shrank. She did not hate you. She simply could not leave you out of the book. ` +
          q(
            n,
            "You must understand that it wasn't personal. Not at first. I'd made a promise to a dead man and you were on the page. When I realised how hard you were to read, I stopped being able to pretend it was only business.",
          ),
        ` When you took her, she was surprised to find she was relieved. She had been carrying the book for so long that being caught felt, strangely, like being allowed to put it down. <br><br>` +
          ` She does not know what to do with a life that is not a debt. She is wary of you, and she is wary of that feeling, and she has not yet decided which one she trusts less. ` +
          q(
            n,
            "Don't mistake this for forgiveness. I don't know what it is. But I'll tell you something I have told nobody: for the first time since I was nine I slept through the night. I don't know what that says about me, or about you.",
          ),
      ],
      hopes: ` <strong>${n}:</strong> <em>I'd like to stop keeping the book. <br><br> I don't know if that's possible; I've been writing in it all my life. But if there is somewhere I could put it down, I think it might be here. <br><br> Give me work that is mine. Give me a house to keep in order, a network to run, something that is built rather than something that was taken. If you do, I think I could stop being the Spyder and find out who ${n} was before the winter.</em>`,
    },
  };
}

function current(): { st: Story; n: string } {
  const a = arc();
  const n = String(a?.first ?? s.girlname ?? 'Isolde');
  const l = String(a?.last ?? 'Voss');
  const motive: MotiveKey = a?.motive ?? 'broker';
  return { st: stories(n, l, a?.factionLabel ?? 'her paymasters')[motive], n };
}

const more = (needAt: number, nextAction: 'action1' | 'action2') => {
  html('<b>');
  if (Number(t.masterlove) < needAt) {
    html(' You need to raise ');
    html(String(t.girlnames ?? 'Her'));
    html(' Disposition if you want to learn more! ');
  } else {
    html('<em>');
    link('More information available!', t.passage, () => {
      (s as any)[nextAction] = true;
    });
    html('</em>');
  }
  html('</b>');
};

/** Background? (called for girlid 57). Three pages, like the other characters: Disposition 20 / 30 / 60. */
export function spyderBackground() {
  const { st } = current();
  const ml = Number(t.masterlove);
  if (ml >= 20 && s.action1 === false && s.action2 === false) {
    html(st.pages[0] + '<br>');
    more(30, 'action1');
  }
  if (ml >= 30 && s.action1 === true) {
    html(st.pages[1] + '<br>');
    more(60, 'action2');
    s.action1 = false;
  }
  if (ml >= 60 && s.action2 === true) {
    html(st.pages[2]);
    s.action2 = false;
  }
}

/** Hopes and dreams (called for girlid 57). */
export function spyderHopes() {
  html(current().st.hopes + '<br><br>');
  t.noscold = true;
}
