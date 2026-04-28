# Number Guess Kit

> TypeScript helper kit for the `number-guess-arcade` Clarity contract on Stacks mainnet.

[![npm-style](https://img.shields.io/badge/types-typescript-3178c6)](https://www.typescriptlang.org)
[![Stacks](https://img.shields.io/badge/Stacks-Mainnet-blueviolet)](https://www.stacks.co)
![license](https://img.shields.io/badge/license-MIT-blue)

A small client-side toolkit for number guessing game: contract identifiers, network constants, and ready-to-use call helpers. Drop it into a frontend or a worker and skip the boilerplate.

## Install

```bash
git clone https://github.com/brventonbeshers-ship-it/number-guess-kit.git
cd number-guess-kit
npm install
```

## Usage

```ts
import { FULL_CONTRACT_ID, EXPLORER_URL } from './src';

console.log('contract:', FULL_CONTRACT_ID);
console.log('explorer:', EXPLORER_URL);
```

See [`examples/basic.ts`](./examples/basic.ts) for a fuller snippet.

## What's inside

| Path | Purpose |
|---|---|
| `contracts/number-guess.clar` | Clarity source of the deployed contract |
| `src/constants.ts` | Network + contract identifiers |
| `src/index.ts` | Re-exports + small helpers |
| `examples/basic.ts` | Minimal usage sample |

## Contract

| Field | Value |
|---|---|
| Network | Stacks Mainnet |
| Deployer | `SP1Q7YR67R6WGP28NXDJD1WZ11REPAAXRJJ3V6RKM` |
| Name | `number-guess-arcade` |
| Explorer | [Hiro](https://explorer.hiro.so/txid/SP1Q7YR67R6WGP28NXDJD1WZ11REPAAXRJJ3V6RKM.number-guess-arcade?chain=mainnet) |

## License

MIT © brventonbeshers
