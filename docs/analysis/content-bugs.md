# Content bugs found by the TypeScript migration

These come from the original Twine passages. Behaviour was kept identical; each spot is annotated in the source with `@ts-ignore`/`@ts-nocheck`.

| passage file | line | problem | code |
| --- | --- | --- | --- |
| AskEngine.ts | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |
| CCCP.ts | 116 | Left side of comma operator is unused and has no side effects. | `s.cccpintcap += (5, 5, 10, 0, 5, -5);` |
| CombatRoll.ts | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |
| EventStories.ts | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |
| Home.ts | 1881 | Cannot find name 'swa'. | `s.swag += swa;` |
| IniTop.ts | 1666 | This condition will always return 'false'. | `if (t.npc.salarynow === undefined \|\| t.npc.salarynow === NaN) {` |
| MScavingTexts.ts | 4571 | Left side of comma operator is unused and has no side effects. | `s.chance += (-40, -30, -50, 10, 14, 25, 25, 12, 60);` |
| MScavingTexts.ts | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |
| NewRan.ts | 6297 | Cannot find name '_$ran_int'. | `_$ran_int = -15;` |
| NewRan.ts | 6289 | Cannot find name '_$ran_kind'. | `_$ran_kind -= 20;` |
| NewRanBack.ts | 2907 | Left side of comma operator is unused and has no side effects. | `s.ran_tech += (5, 10);` |
| NewRanBack.ts | 2905 | Left side of comma operator is unused and has no side effects. | `s.ran_aca += (5, 10);` |
| RanTexts.ts | 10272 | Cannot find name 'deep'. | `s.npc.av11.deepxp += deep;` |
| Rifle.ts | 202 | An object literal cannot have multiple properties with the same name. | `traitcrack: 100,` |
| SMenu2.ts | 1000 | Property 'contains' does not exist on type 'string[]'. | `].contains(t.npc.girlname),` |
| SlaveSay.ts | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |
