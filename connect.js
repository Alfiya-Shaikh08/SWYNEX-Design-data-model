const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const { MongoClient } = require("mongodb");
const fs = require("fs");

const uri = "mongodb+srv://alfiyashaikh0186_db_user:t0tCCmqSElKI3xDo@cluster0.anslw5b.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(uri);

async function connectDB() {
    try {
        await client.connect();

        console.log("You successfully connected to MongoDB!");

        const db = client.db("swynex");
        console.log("Database:", db.databaseName);

        const listings = JSON.parse(
            fs.readFileSync("./output/Listing-output.json", "utf8")
        );

        const collection = db.collection("listings");

        const count = await collection.countDocuments();

        if (count === 0) {
            const result = await collection.insertMany(listings);
            console.log("Records inserted:", result.insertedCount);
        } else {
            console.log("Listings already exist:", count);
        }

    }  catch (error) {
        console.log("Connection failed:");
        console.log(error);
    } finally {
        await client.close();
    }
}

connectDB();