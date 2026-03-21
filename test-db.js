const mongoose = require("mongoose");
const Temple = require("./Server/models/Temple");
require("dotenv").config({ path: "./Server/.env" });

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const temples = await Temple.find({});
  console.log("Total Temples:", temples.length);
  if (temples.length > 0) {
    console.log("First Temple Images:", temples[0].images);
  }
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
