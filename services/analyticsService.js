const mysql = require("../server/config/mysql");
const bigquery = require("../server/config/bigquery");
const Review = require("../models/Review");

async function syncAnalyticsData() {

  try {

    // MYSQL DATA
    const [users] = await mysql.query(`
      SELECT * FROM users
    `);

    const [products] = await mysql.query(`
      SELECT * FROM products
    `);

    // MONGODB DATA
    const reviews = await Review.find();

    // MERGE DATA
    const rows = reviews.map((review) => {

      const user = users.find(
        u => u.id === review.userId
      );

      const product = products.find(
        p => p.id === review.productId
      );

      return {
        user_id: review.userId,
        user_name: user?.name || "Unknown",
        product_id: review.productId,
        product_name: product?.name || "Unknown",
        category: product?.category || "Unknown",
        price: product?.price || 0,
        rating: review.rating,
        sentiment: review.sentiment,
        review: review.review,
      };
    });

    // INSERT INTO BIGQUERY
    await bigquery
      .dataset("analytics_dataset")
      .table("reviews_analytics")
      .insert(rows);

    console.log("✅ Analytics Data Synced");

  } catch (error) {

    console.log(error);

  }
}

module.exports = syncAnalyticsData;