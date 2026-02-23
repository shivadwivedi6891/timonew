const bip39 = require("bip39");
const ecc = require("tiny-secp256k1");
const { BIP32Factory } = require("bip32");

const bip32 = BIP32Factory(ecc);

// generate seed
const mnemonic = bip39.generateMnemonic();
console.log("\nSeed phrase:\n", mnemonic);

const seed = bip39.mnemonicToSeedSync(mnemonic);
const root = bip32.fromSeed(seed);

// TRON account node
const accountNode = root.derivePath("m/44'/195'/0'");

// export xpub
const xpub = accountNode.neutered().toBase58();

console.log("\nXPUB:\n", xpub);
