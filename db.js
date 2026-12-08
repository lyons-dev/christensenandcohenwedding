const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000
});

let database;

async function connectDB() {
    await client.connect();

    database = client.db('weddingDB');

    console.log('Connected to MongoDB');
}

function getDB() {
    return database;
}

module.exports = { connectDB, getDB };