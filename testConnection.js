const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://Amarjeet:Amarjeet979844@accenture.gukbo6q.mongodb.net/?retryWrites=true&w=majority&appName=Accenture";

async function connect() {
  try {
    const client = new MongoClient(uri);

    await client.connect();

    console.log("✅ Connected Successfully");

    await client.close();

  } catch (err) {
    console.error(err);
  }
}

connect();