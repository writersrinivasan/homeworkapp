const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');

// Load env vars
dotenv.config({ path: './src/config/config.env' });

// Load models
const Topic = require('./src/models/TopicModel');

// Connect to DB
connectDB();

// Read JSON files
const topics = JSON.parse(
  fs.readFileSync(`${__dirname}/_data/topics.json`, 'utf-8')
);

// Import into DB
const importData = async () => {
  try {
    await Topic.create(topics);
    console.log('Data Imported...');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

// Delete data
const deleteData = async () => {
  try {
    await Topic.deleteMany();
    console.log('Data Destroyed...');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

if (process.argv[2] === '-i') {
  importData();
} else if (process.argv[2] === '-d') {
  deleteData();
}
