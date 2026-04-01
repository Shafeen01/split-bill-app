import algosdk from "algosdk";

// Algokit localnet default connection
const token = "a".repeat(64); // default localnet token
const server = "http://localhost";
const port = 4001;

const client = new algosdk.Algodv2(token, server, port);

(async () => {
  try {
    const status = await client.status().do();
    console.log("Localnet status:", status);
  } catch (err) {
    console.error("Error connecting to localnet:", err);
  }
})();
