const { BigQuery } = require("@google-cloud/bigquery");

const bigquery = new BigQuery({
  keyFilename: "google keys.json",
  projectId: "lsdb-analysis",
});

module.exports = bigquery;