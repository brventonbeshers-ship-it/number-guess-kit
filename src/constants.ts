// Network + contract identifiers for the deployed Clarity contract.
export const NETWORK = 'mainnet' as const;
export const CONTRACT_ADDRESS = 'SP1Q7YR67R6WGP28NXDJD1WZ11REPAAXRJJ3V6RKM';
export const CONTRACT_NAME = 'number-guess-arcade';
export const FULL_CONTRACT_ID = `${CONTRACT_ADDRESS}.${CONTRACT_NAME}` as const;
export const EXPLORER_URL = `https://explorer.hiro.so/txid/${FULL_CONTRACT_ID}?chain=mainnet`;
export const HIRO_API = 'https://api.hiro.so';
