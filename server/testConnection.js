const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://Nandini:Nandu%401028@onlinecomplaintdb.gj6lsca.mongodb.net/?appName=OnlineComplaintDB";

const client = new MongoClient(uri);

async function test() {
  try {
    await client.connect();
    console.log("✅ Connected successfully!");
    await client.close();
  } catch (err) {
    console.error("❌ Connection failed:");
    console.error(err);
  }
}

test();