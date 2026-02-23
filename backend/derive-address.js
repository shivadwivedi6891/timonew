

const ecc = require("tiny-secp256k1");
const secp = require("tiny-secp256k1");
const { BIP32Factory } = require("bip32");
const { TronWeb } = require("tronweb");
const keccak = require("keccak");

const bip32 = BIP32Factory(ecc);

const tronWeb = new TronWeb({
  fullHost: "https://api.trongrid.io"
});

const xpub = "xpub6CkrNdtEzPpqBx3xXNs9vdGA3Gwn851YxRTr2vEAUxUHR9yMy8osxXvMHshmU9dUptDVAzTusgF6HYrtJ61NpTmQGN6wdjbYzyAodypwjNa";

const accountNode = bip32.fromBase58(xpub);

const index = Number(process.argv[2] || 0);

const child = accountNode.derive(0).derive(index);

// decompress pubkey
const uncompressed = secp.pointCompress(child.publicKey, false);
const pubKey = Buffer.from(uncompressed.slice(1));

// keccak hash
const hash = keccak("keccak256").update(pubKey).digest();

// tron address
const addressHex = "41" + hash.slice(-20).toString("hex");
const address = tronWeb.address.fromHex(addressHex);

console.log(`\nDerived address index ${index}:`);
console.log(address);
