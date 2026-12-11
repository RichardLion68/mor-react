// Asking the Spy Chief about the Spyder (Interact > Talk > Ask > "About the Spyder").
// Available once the Spyder has started interfering (stage nuisance or hunt) and only with the Spy Chief herself.
// The passage SpyChiefTalk draws the screen; the dialogue and what the chief knows come from here.
// Exported: spyderTalkAvailable(), spyTalkLink(), TALK_TOPICS, spyTalkBody(topic), spyTalkButtons()
import { html, link, s } from '../api';
import { net } from './spy';
import { arc, combatAvailable, motiveOf, SPYDER, trapStatus } from './spy-spyder';
import { openOps } from './spy-reports';

const today = () => Number(s.days) || 0;

/** Is the person you are talking to the Spy Chief, and has the Spyder started to interfere? */
export function spyderTalkAvailable(): boolean {
  if (!s.spychief || Number(s.girlid) !== Number(s.spychief)) return false;
  const a = arc();
  return a?.stage === 'nuisance' || a?.stage === 'hunt';
}

/** The "About the Spyder" link in the Ask menu (Talk). */
export function spyTalkLink() {
  if (!spyderTalkAvailable()) return;
  link('About the Spyder', 'SpyChiefTalk', () => {
    s.spytalk = 0;
  });
  html(' ');
}

export const TALK_TOPICS = [
  { id: 1, label: 'Who is she?' },
  { id: 2, label: 'What has she cost us?' },
  { id: 3, label: 'Why is she doing this?' },
  { id: 4, label: 'How do we find her?' },
] as const;

const you = (t: string) => `<p><strong>You:</strong> <em>"${t}"</em></p>`;
const she = (name: string, t: string) => `<p><strong>${name}:</strong> "${t}"</p>`;

/** The dialogue for one topic (0 = the opening). Returns HTML. May change state: a topic can turn up a clue (once a week). */
export function spyTalkBody(topic: number): string {
  const a = arc();
  if (!a) return '<em>She has nothing to tell you about that.</em>';
  const name = String(s.girlname ?? 'Your spy chief');
  const n = net();
  const hunt = a.stage === 'hunt';
  const m = motiveOf(a);
  const full = `${a.first} ${a.last}`;

  if (topic === 0) {
    return (
      `<p>You close the door and ask ${name} to go over what the network has on the Spyder. She puts down what she was doing and listens.</p>` +
      you(hunt ? 'Tell me everything you have on the Spyder.' : 'The Spyder. What do we actually know?') +
      she(
        name,
        hunt
          ? "More than I did. Ask, and I'll tell you what I can stand behind, and what I only suspect."
          : "Less than I'd like. Ask, and I'll tell you what I can stand behind, and what I only suspect.",
      )
    );
  }

  if (topic === 1) {
    let out = you('Who is she?');
    if (hunt) {
      out +=
        she(
          name,
          `Her name is ${full}. Or it is the name she is using this season, which is the same thing to us. She runs a network like ours, only older and better hidden, and she is careful in a way I recognise.`,
        ) +
        you('Have we seen her?') +
        she(
          name,
          "Her work, never her. She doesn't carry a weapon; she carries a list of names. She will talk her way out of almost anything if you give her a chance to speak.",
        );
    } else {
      out +=
        she(
          name,
          "I can't give you a name yet. I can tell you she exists. Wherever one of my people sits down somewhere useful, someone has been there first, or sits down beside them an hour later. That is a single mind, not luck. The street calls her the Spyder.",
        ) +
        you("Nobody's seen her?") +
        she(
          name,
          'Nobody who kept talking about it. ' +
            (a.clues >= 3
              ? "I have pieces now: a courier who takes the same road twice, and two names that don't add up. It isn't enough to put a hand on her, but it's the shape of someone."
              : 'I have rumours and one bad habit of hers: she is tidy. I will find the thread.'),
        );
    }
    return out;
  }

  if (topic === 2) {
    let out = you('What has she cost us so far?');
    const caught = Number(n.caught) || 0;
    const pressure = Number(n.pressure) || 0;
    const lines: string[] = [];
    if (caught > 0)
      lines.push(
        `We have lost ${caught} agent${caught === 1 ? '' : 's'} to capture so far. I don't believe that was all bad luck.`,
      );
    if (a.escapes > 0)
      lines.push(`She has already slipped through your fingers ${a.escapes === 1 ? 'once' : a.escapes + ' times'}.`);
    lines.push(
      pressure >= 3
        ? 'My people feel watched, and they are easier to catch for it. She is tightening the screws.'
        : pressure >= 1
          ? 'My people are a little more jumpy than they were. She is leaning on us, but gently so far.'
          : 'It has been quiet lately, which I trust less than noise.',
    );
    out += she(name, lines.join(' '));
    const open = openOps().filter(
      (o) => o.kind === 'spyder_poach' || o.kind === 'spyder_trap' || o.kind === 'spyder_lead',
    );
    if (open.length) {
      out += you('Anything I can do about it right now?');
      out += she(
        name,
        `Yes. ${open
          .map((o) => `"${o.title}" is still open`)
          .join(
            ', and ',
          )}. Deal with ${open.length === 1 ? 'it' : 'them'} from the network screen before the time runs out.`,
      );
    } else {
      out += you('Is there anything open I should be dealing with?');
      out += she(name, 'Nothing that carries her mark right now. When there is, it will be in the reports.');
    }
    return out;
  }

  if (topic === 3) {
    let out = you('Why is she doing this to us?');
    if (hunt) {
      out += she(name, `${m.reveal(a)} I wouldn't have said it so plainly before. Now I'm certain of it.`);
    } else {
      const guess: Record<string, string> = {
        republic:
          "The paper trail is too neat. Officials don't like to leave it, but when they do, it looks like this. I'd put a government's patience behind her, though I can't prove it.",
        faction: `Her purse doesn't smell local. Coin that spends well in someone else's markets. Someone with an army and no appetite to use it yet wants us blind. ${a.factionLabel ? 'I have my suspicions about a certain power, but I will not say it until I can show you why.' : ''}`,
        broker:
          "Everything she takes, she sells, and she doesn't pick sides. I'd say she answers to nobody and works for whoever paid last. That is the worst kind of enemy, because everyone is also her customer.",
        house:
          "It feels personal. A professional picks the weak point; she picks the things that hurt. If someone out there is carrying a grudge against you, she's the hand it is using.",
      };
      out +=
        she(name, guess[a.motive] ?? "I can't say yet.") +
        you("So you're guessing.") +
        she(name, 'Educated, but a guess. Give me more leads and I will turn it into something you can use.');
    }
    return out;
  }

  // topic 4: how to find her
  let out = you('How do we find her?');
  if (hunt) {
    const trap = trapStatus(a);
    out += she(
      name,
      trap.state === 'choose'
        ? "We already have enough to move. Choose how you want to take her and I'll have the ground ready. Open the Spyder file from the spy network and pick a plan."
        : trap.state === 'waiting'
          ? `The trap is being prepared. It will be ready in ${trap.toReady} day${trap.toReady === 1 ? '' : 's'}. Don't move early.`
          : `The trap is ready. You have ${trap.left} day${trap.left === 1 ? '' : 's'} before she's gone again.`,
    );
    return out;
  }
  const need = SPYDER.cluesToHunt;
  if (a.clues >= need && !combatAvailable()) {
    return (
      out +
      she(
        name,
        "I know where she is. Taking her means a fight, and the household isn't set up to give her one. I can't help you more than that.",
      )
    );
  }
  out += she(
    name,
    a.clues < 2
      ? "Slowly. Every thread she leaves is a lead: a courier, a name, a safehouse she shouldn't use twice. Follow the leads the network brings in, and don't ignore her mischief; those are the same threads she pulls on us."
      : a.clues < need - 1
        ? "We're getting somewhere. Follow the next leads that come in. Each one narrows her. Keep my people on the targets she's been watching, and keep the surveillance up."
        : "One more good thread and I think we have her. Don't let the leads expire.",
  );
  const day = today();
  if (a.talkDay === undefined || day - a.talkDay >= 7) {
    a.talkDay = day;
    a.clues += 1;
    out +=
      you('Show me what you have.') +
      she(
        name,
        `We spread it all out and read it together. ${name} points to a gap: a night nobody was watching, in a place that matters. By the time we are done, there is something new to follow.`,
      ) +
      '<p><em>Going over the file with her turns up another clue toward the Spyder.</em></p>';
  } else {
    out += she(
      name,
      "I've been through the file with you this week. Give me a few days and something new will turn up.",
    );
  }
  return out;
}
