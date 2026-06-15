import dotenv from "dotenv";
dotenv.config({
  path: ".env"
});

import OpenAI from "openai";
const client = new OpenAI({
  apiKey: process.env.APIkeyVenonOrg,
});
 