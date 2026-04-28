// Public surface of number-guess-kit.
export * from './constants';

import { CONTRACT_ADDRESS, CONTRACT_NAME, HIRO_API } from './constants';

/** Returns the Hiro REST URL for read-only function calls. */
export function readOnlyUrl(fnName: string): string {
  return `${HIRO_API}/v2/contracts/call-read/${CONTRACT_ADDRESS}/${CONTRACT_NAME}/${fnName}`;
}
