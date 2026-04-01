import algosdk from "algosdk";

// Localnet connection
const token = "a".repeat(64);  // default localnet token
const server = "http://localhost";
const port = 4001;

const client = new algosdk.Algodv2(token, server, port);

// Example: Add known test accounts (from Algokit localnet defaults)
// You can also add your Pera Wallet address here
const testAccounts = [
    "PASTE_ACCOUNT_ADDRESS_1_HERE",
    "PASTE_ACCOUNT_ADDRESS_2_HERE"
];

(async () => {
    try {
        console.log("=== Localnet Accounts ===");
        for (let addr of testAccounts) {
            const info = await client.accountInformation(addr).do();
            console.log(`Address: ${addr}`);
            console.log(`  ALGO Balance: ${info.amount / 1e6} ALGO`);
            if (info.assets && info.assets.length > 0) {
                console.log("  ASA Balances:");
                for (let asset of info.assets) {
                    console.log(`    Asset ID: ${asset['asset-id']}, Amount: ${asset.amount}`);
                }
            }
            console.log("---------------------------");
        }
    } catch (err) {
        console.error("Error fetching account info:", err);
    }
})();