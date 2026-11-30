# Content bugs found by the TypeScript migration

These come from the original Twine passages. Behaviour was kept identical; each spot is annotated in the source with `@ts-ignore`/`@ts-nocheck`.

| passage file | line | problem | code |
| --- | --- | --- | --- |
| spy.ts | 61 | Property 'spynet' does not exist on type 'State'. | `return s.spynet as SpyNet;` |
| spy.ts | 60 | Property 'spynet' does not exist on type 'State'. | `if (!s.spynet.lostFrom) s.spynet.lostFrom = [];` |
| spy.ts | 48 | Property 'spynet' does not exist on type 'State'. | `s.spynet = {` |
| spy.ts | 47 | Property 'spynet' does not exist on type 'State'. | `if (!s.spynet)` |
| AskEngine.ts | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |
| CombatRoll.ts | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |
| EventStories.ts | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |
| Home.ts | 1890 | Cannot find name 'swa'. | `s.swag += swa;` |
| IniTop.ts | 1702 | This condition will always return 'false'. | `if (t.npc.salarynow === undefined \|\| t.npc.salarynow === NaN) {` |
| MScavingTexts.ts | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |
| NewRan.ts | 6419 | Cannot find name '_$ran_int'. | `_$ran_int = -15;` |
| NewRan.ts | 6411 | Cannot find name '_$ran_kind'. | `_$ran_kind -= 20;` |
| NewRanHistory.ts | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |
| RaanaLaraGameOverV1699.ts | 16 | Property 'restart' does not exist on type '{ isIdle: () => boolean; minDomActionDelay: number; play: (n: string) => void; }'. | `Engine.restart();` |
| RaanaLaraPurchaseV16130.ts | 9 | Property 'raanaFirstTitan' does not exist on type '{}'. | `return n && n.raanaFirstTitan === true;` |
| RanTexts.ts | 10281 | Cannot find name 'deep'. | `s.npc.av11.deepxp += deep;` |
| Rifle.ts | 202 | An object literal cannot have multiple properties with the same name. | `traitcrack: 100,` |
| SMenu2.ts | 1127 | Property 'contains' does not exist on type 'string[]'. | `].contains(t.npc.girlname),` |
| SlaveSay.ts | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |
