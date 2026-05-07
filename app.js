const express = require("express");

const connectMongo = require("./server/config/mongo");
const syncAnalyticsData = require("./services/analyticsService");

const app = express();

async function start() {

  await connectMongo();

  // SEND DATA TO BIGQUERY
  await syncAnalyticsData();

  app.get("/", (req, res) => {
    res.send("Analytics Server Running");
  });

  app.listen(5000, () => {
    console.log("🚀 Server Running");
  });
}

start();