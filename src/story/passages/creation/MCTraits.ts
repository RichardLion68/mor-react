// Migrated from Twine passage "MCTraits" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'MCTraits', tags: ['nobr'] };

export default function p_MCTraits() {
  if (s.raanaLaraFirstDuelReward === true) {
    text(' ');
    s.traitsList.push({
      name: 'First Titan',
      tip: 'Defeated Lara Veyr in a duel. Permanent +5 Bondage, +5 Willpower.',
    });
    text(' ');
  }
  if (s.mctraitrepublic === 1) {
    s.traitsList.push({
      name: 'Ammo Pack',
      tip: 'No ammo reduction if Ikaanos Control is 10+ and Ikaanos Cash is $5m+.',
    });
  }
  if (s.mch.office.furn11 >= 10) {
    s.traitsList.push({ name: 'Ape Hunter', tip: 'Has 10+ Beryll ape skulls on display (office).' });
  }
  if (s.mctraitat >= 75) {
    s.traitsList.push({ name: 'Attractive', tip: '20% chance to score a critical<br> success during seduction.' });
  }
  if (s.quest_armand === 16) {
    s.traitsList.push({ name: 'Bank of Ikaanos Benefactor', tip: '+5 permanent power value.' });
  }
  s.traitsList.push({
    name:
      s.mybattles <= 9 && s.ranged <= 49
        ? 'Novice warrior (I)'
        : s.mybattles <= 24
          ? 'Novice Warrior (II)'
          : s.mybattles <= 49
            ? 'Experienced Warrior (I)'
            : s.mybattles <= 99
              ? 'Experienced Warrior (II)'
              : s.mybattles <= 199
                ? 'Veteran Warrior'
                : s.mybattles <= 299
                  ? 'Expert Warrior'
                  : s.mybattles <= 499
                    ? 'Warrior Elite'
                    : s.mybattles <= 999
                      ? 'Legendary Warrior'
                      : 'Warlord of Raana',
    tip: "Battles fought: $mybattles<br>''Downed enemies:'' $mckilled",
  });
  if (s.mctraitbrain >= 75) {
    s.traitsList.push({ name: 'Brainy', tip: '15-20% better yield from<br> skill books.' });
  }
  if (s.back_bus >= 3) {
    s.traitsList.push({
      name: 'Business Competence',
      tip: '5% extra income from all businesses<br> and 10% additional Production<br> points from workshops.',
    });
  }
  if (s.back_spy >= 3) {
    s.traitsList.push({
      name: 'Spymaster',
      tip: '+10% intel from Spy Network operations,<br> 25% lower chance of exposure<br> and a rating bonus for your Spy Chief.',
    });
  }
  if (s.back_sold >= 3) {
    s.traitsList.push({ name: 'Captain', tip: 'Various boons, discounts and job assignments available.' });
  }
  if (s.mctraitcrack >= 75) {
    s.traitsList.push({ name: 'Crackshot', tip: 'Increased critical success <br>chance (Ranged combat).' });
  }
  if (s.ironcrusades >= 5 && s.mcrel.faith === 5) {
    s.traitsList.push({ name: 'Crusader', tip: '+2 Devotion (Christian) per day.' });
  }
  if (s.aca_daria >= 7 && s.masterint >= 70) {
    s.traitsList.push({
      name: "Daria's Gift",
      tip: "+30 persuade bonus if npc intelligence is <br>15 points lower than the mc's.",
    });
  }
  if (s.mctraitdead >= 75) {
    s.traitsList.push({ name: 'Deadly Strike', tip: 'Increased critical success <br>chance (Melee combat).' });
  }
  if (s.mctraitdefender >= 1) {
    s.traitsList.push({
      name: 'Defender of Ikaanos',
      tip: "15% chance of increasing other <br> NPCs' Respect (+1/day, cap: 50).",
    });
  }
  if (s.mctraitdis >= 75) {
    s.traitsList.push({ name: 'Disciplined', tip: '+30 training chance bonus.' });
  }
  if (s.back_doc >= 3) {
    s.traitsList.push({ name: 'Doctor', tip: '25% discount on tendstims.' });
  }
  if (s.mctraitdominus >= 75) {
    s.traitsList.push({ name: 'Dominus', tip: '+40 chance boost during WILLPOWER <br>decreasing sermons.' });
  }
  if (s.mctraitmentor >= 75) {
    s.traitsList.push({ name: 'Educator', tip: 'One extra Training session per day.' });
  }
  if (s.mctraiten >= 75) {
    s.traitsList.push({ name: 'Engineer', tip: 'x2 household upgrade actions.' });
  }
  if (s.mctraitfort >= 10) {
    s.traitsList.push({
      name: 'Fortbreaker',
      tip: 'Forts cleared: $mctraitfort.<<if $mctraitfort gte 20 and $mctraitfort lte 39>><br>dmg against fortifications: +15%.<</if>><<if $mctraitfort gte 40>><br>dmg against fortifications: +30%.<</if>><<if $mctraitfort gte 60>><br>dmg against fortifications (npcs): +15%.<</if>>',
    });
  }
  if (s.mctraitgod >= 100) {
    s.traitsList.push({ name: "God's Chosen", tip: 'Cannot convert to other religions.' });
  }
  if (s.mctraitgun >= 75) {
    s.traitsList.push({ name: 'Gunslinger', tip: '+12 damage with onehanded sidearms.' });
  }
  if (s.mctraitharem >= 100) {
    s.traitsList.push({ name: 'Harem Lord', tip: 'All Sexual experience gains are <br>doubled (NPCs only).' });
  }
  if (s.mctraitiron >= 100) {
    s.traitsList.push({
      name: 'Iron Knight',
      tip: 'Damage reduced by 50% from warlocks <br>and cultists<br>+25 damage against dengis, zealots, <br>prowlers and tar snakes.',
    });
  }
  if (s.mctraitpin >= 100) {
    s.traitsList.push({ name: 'Kingpin' });
  }
  if (s.mctraitman >= 75) {
    s.traitsList.push({ name: 'Manhunter', tip: '+15% incapacitation chance and <br> +15% slave sell value.' });
  }
  if (s.load >= 3) {
    s.traitsList.push({ name: 'Massive Load', tip: 'Cum load: 70ml.' });
  }
  if (s.mctraitmare >= 75) {
    s.traitsList.push({
      name: 'Master of Mares',
      tip: '<center>25% Arousal increase chance during <br>female NPC interactions (potency: $marepoints).</center>',
    });
  }
  if (s.mctraitrope >= 100) {
    s.traitsList.push({ name: 'Master of Ropes', tip: 'Increased bondage arousal gain.' });
  }
  t.mcvirgin = 0;
  t.mcvirgin += s.mctakevirgin;
  t.mcvirgin += s.mctakeanalvirgin;
  if (t.mcvirgin >= 15) {
    s.traitsList.push({
      name: 'Master of Virgins (_mcvirgin)',
      tip: 'Increased chance bonus (+30) <br>when fucking virgins.',
    });
  }
  if (s.mctraitmwar >= 1) {
    s.traitsList.push({ name: 'Master of War', tip: '+20 damage in combat.' });
  }
  if (s.mctraitsniper >= 100) {
    s.traitsList.push({ name: 'Master Sniper', tip: '+1D20 combat damage (ranged weapons)' });
  }
  if (s.mctraittac >= 1) {
    s.traitsList.push({
      name: 'Master Tactician',
      tip: '-75 chance penalty for enemies (first round) and +3 damage (followers).',
    });
  }
  if (s.mctraitmountain >= 51) {
    s.traitsList.push({ name: 'Mountain Man', tip: 'Increased STA and STR caps, decreased DEX cap.' });
  }
  if (s.mctraitviking >= 100) {
    s.traitsList.push({ name: 'Oathsworn', tip: 'Cannot convert to other religions.<br>+3 combat damage.' });
  }
  if (s.mctraitordi >= 100) {
    s.traitsList.push({ name: 'Ordinary', tip: 'Attributes and skills cap at 85.' });
  }
  if (s.mctraitparty >= 75) {
    s.traitsList.push({ name: 'Party Animal', tip: 'Additional Happiness and Affection <br>from pool parties.' });
  }
  if (s.mctraitpreach >= 75) {
    s.traitsList.push({ name: 'Preacher', tip: '+2 Devotion points per day and <br> +15 conversion chance bonus.' });
  }
  if (s.mctraitsavior >= 75) {
    text('   ');
    s.traitsList.push({
      name: 'Savior of Ikaanos',
      tip: ' <li>+25 Power Value.</li> <li>+20 Chance bonus (Senate meetings).</li> ',
    });
    text(' ');
  }
  if (s.mcsynth >= 5) {
    s.traitsList.push({
      name: 'Synthetic Load',
      tip: " <center>''- Cybernetic Augmentation -''<br> <<if $mcsynth lte 9>>Very low<<elseif $mcsynth lte 19>>Baseline<<elseif $mcsynth lte 39>>Altered<<elseif $mcsynth lte 59>>Integrated<<elseif $mcsynth lte 99>>Post-organic<<else>>synthetic entity<</if>> ($mcsynth/100).</center> <br> <<if $mcsynth gte 10>> EFFECTS:<br> <<if $mcsynth lte 19>> • Charm penalty (-5).<br> <<elseif $mcsynth lte 39>> • Charm penalty (-20).<br> <<elseif $mcsynth lte 59>> • Charm penalty (-30).<br> <<elseif $mcsynth lte 99>> • Charm penalty (-30).<br> • CHARISMA capped at 70.<br> • BEAUTY capped at 70.<br> <<else>> • Charm penalty (-30).<br> • CHARISMA capped at 50.<br> • BEAUTY capped at 50.<br> <</if>> <</if>> ",
    });
  }
  if (s.mctraittask >= 1) {
    s.traitsList.push({ name: 'Taskmaster', tip: 'Homeschooling increases<br> Perf. and Sub. traits.' });
  }
  if (s.mctraittech >= 75) {
    s.traitsList.push({ name: 'Techie', tip: '+20 hacking bonus.' });
  }
  if (s.teeny >= 1) {
    s.traitsList.push({ name: 'Teen Subduer', tip: '+25 success chance when interacting <br> with teenagers.' });
  }
  if (s.plimp[5] >= 1) {
    s.traitsList.push({
      name: 'Touch of Adonis',
      tip: '+50 bondage/flagellation bonus if <br> NPC Corruption is below 20.<br>orgasms always decrease the vanilla<br> trait (-1/orgasm).',
    });
  }
  if (s.mctraittough >= 75) {
    s.traitsList.push({ name: 'Tough', tip: '8% natural damage Soak.' });
  }
  if (s.mctraitugly >= 100) {
    s.traitsList.push({ name: 'Ugly', tip: 'Beauty capped at 35.' });
  }
  if (s.quest_smr >= 63 && s.hawaii !== 3) {
    text('   ');
    s.traitsList.push({
      name: 'Vice-Chancellor',
      tip: ' <li>Power Value increased by 25%.</li> <li>+25 chance boost for Senate propositions.</li> ',
    });
    text(' ');
  }
  if (s.mctraitwarmedal >= 5) {
    s.traitsList.push({
      name: 'War Hero',
      tip: 'The cap for combat respect <br> gains is increased to <<if $mctraitwarmedal lte 9>>23<<elseif $mctraitwarmedal lte 14>>25<<else>>30<</if>>.',
    });
  }
  if (s.cock >= 3) {
    text('   ');
    s.traitsList.push({
      name: 'Well-hung',
      tip: 'Large penis size (diameter: <<if $cock is 3>><<if $measure is 1>>6.2 cm<<else>>2.4 inches<</if>><</if>><<if $cock is 4>><<if $measure is 1>>7 cm<<else>>2.8 inches<</if>><</if>>).',
    });
    text(' ');
  }
  if (s.mctraitwild >= 75) {
    s.traitsList.push({ name: 'Wildborn', tip: '+15 hunting chance bonus and <br> 50% additional hunting yield.' });
  }
  if (s.mctraitz >= 25) {
    s.traitsList.push({ name: 'Z-mark', tip: '+5 Stamina point regeneration.<br>+5 HEALTH regeneration.' });
  }
  if (s.mctraitfilth >= 75) {
    s.traitsList.push({ name: 'Body Odor', tip: 'Faster accumulation of Filth.' });
  }
  if (s.mctraitdebt >= 75) {
    s.traitsList.push({ name: 'Debt', tip: 'Remaining debt: $<<print setup.formatNumber($mctraitdebt)>>.' });
  }
  if (s.mctraitglut >= 75) {
    s.traitsList.push({
      name: 'Gluttonous',
      tip: 'Consume 2R extra per day. <br>A 5%/day risk of decreasing Stamina down to a minimum of 49.',
    });
  }
  if (s.mctraithaunt >= 51) {
    s.traitsList.push({
      name: 'Haunted',
      tip: 'Will regain 10 WILLPOWER upon completing Prowler in The Depths chapter 3.',
    });
  }
  if (s.mctraitlaw >= 75) {
    s.traitsList.push({ name: 'Lawful', tip: 'Disabled interactions with bandit factions.' });
  }
  if (s.mctraitlimp >= 75) {
    s.traitsList.push({ name: 'Limp', tip: 'Travel time drastically increased if Stables is not built.' });
  }
  if (s.mctraitwolf >= 75) {
    s.traitsList.push({
      name: 'Lone Wolf',
      tip: 'Combat penalties in large groups.<br>Combat bonuses if fighting alone.',
    });
  }
  if (s.mctraitmis >= 100) {
    s.traitsList.push({ name: 'Misandrist', tip: 'You despise adult males.' });
  }
  if (s.mctraitsight >= 1) {
    s.traitsList.push({ name: 'Near-sighted', tip: '-15 to Ranged combat and hunting rolls.' });
  }
  if (s.mctraitserene >= 100) {
    s.traitsList.push({ name: 'Serenity', tip: '-5 combat damage.<br>effect lasts until Conclude Day.' });
  }
  if (s.mctraitsex >= 100) {
    s.traitsList.push({ name: 'Sex Addict', tip: 'Current penalty: -$mctraitsexp' });
  }
  if (s.mctraitstiff >= 75) {
    s.traitsList.push({ name: 'Stiffness', tip: 'Maximum Dexterity: 70.' });
  }
  if (s.mctraitstima >= 100) {
    s.traitsList.push({ name: 'Stimpack Allergy', tip: 'Cannot use tendstims!' });
  }
  if (s.mctraitjinx >= 75) {
    s.traitsList.push({ name: 'Unlucky', tip: '2% risk of Unlucky domestic event.' });
  }
  if (s.mctraitwb >= 75) {
    s.traitsList.push({ name: 'Weak-boned', tip: 'Maximum Strength: 70.' });
  }
  if (s.mctraitww >= 75) {
    s.traitsList.push({ name: 'Weak-willed', tip: 'Maximum Willpower: 70.' });
  }
}
