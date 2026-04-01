import algosdk from "algosdk";

// Localnet connection
const token = "a".repeat(64);
const server = "http://localhost";
const port = 4001;

const client = new algosdk.Algodv2(token, server, port);

// List some accounts (test accounts in localnet)
(async () => {
  try {
    // Try creating accounts using SDK mnemonics for test
    // Usually you can fund accounts via Algokit faucet or use Pera Wallet accounts
    console.log("You can now use Pera Wallet / AlgoSigner accounts to interact with this localnet");
  } catch (err) {
    console.error(err);
  }
})();