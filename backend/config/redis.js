const { createClient } = require("redis");
const dotEnv = require("dotenv");

dotEnv.config();

const redisClient = createClient({
    url: process.env.REDDIS_URL
});

redisClient.on("error", (err) => {
    console.log("Redis Client Error:", err);
});

const connectRedis = async () => {
    try {
        await redisClient.connect();
        console.log("Redis Successfully Connected.");
    } catch (error) {
        console.log("Cannot Connect to Redis:", error);
    }
};

connectRedis();

module.exports = redisClient;