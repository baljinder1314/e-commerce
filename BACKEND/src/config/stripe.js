const  Stripe = require("stripe");
const dotenv = require("dotenv")
dotenv.config("./.env")

const stripe = Stripe(process.env.KEY_SECRET);

module.exports = stripe;