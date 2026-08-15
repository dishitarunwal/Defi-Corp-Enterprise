const mongoose = require('mongoose');
const { MongoMemoryReplSet } = require('mongodb-memory-server');

let mongoServer;

const connectDB = async () => {
  try {
    console.log('Connecting to MongoDB...');
    
    let uri = process.env.MONGODB_URI;
    
    // Use in-memory MongoDB if URI is missing, set to 'memory', or matches the offline cluster from .env.example
    if (!uri || uri.includes('cluster0.wg8tyij.mongodb.net') || uri === 'memory') {
      console.log('Using in-memory MongoDB Replica Set for local testing (Supports ACID Transactions)...');
      mongoServer = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
      uri = mongoServer.getUri();
    }

    const conn = await mongoose.connect(uri);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Database connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;