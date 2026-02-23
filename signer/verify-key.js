const bip39 = require("bip39");
const ecc = require("tiny-secp256k1");
const { BIP32Factory } = require("bip32");
const { TronWeb } = require("tronweb");

const bip32 = BIP32Factory(ecc);
const tronWeb = new TronWeb({
  fullHost: "https://api.trongrid.io"
});

// ⚠ paste your seed here (test seed only!)
const mnemonic = "mass coconut vague awful album aunt oxygen frozen feel dry exile kitchen";

const index = Number(process.argv[2] || 0);

// derive seed → root
const seed = bip39.mnemonicToSeedSync(mnemonic);
const root = bip32.fromSeed(seed);

// derive child private key
const child = root.derivePath(`m/44'/195'/0'/0/${index}`);
const privateKey = Buffer.from(child.privateKey).toString("hex");


// derive address from private key (ground truth)
const address = tronWeb.address.fromPrivateKey(privateKey);

console.log("\nIndex:", index);
console.log("Private key:", privateKey);
console.log("Derived address:", address);
