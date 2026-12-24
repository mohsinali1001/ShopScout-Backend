
import dotenv from "dotenv";

dotenv.config();

const requiredEnvVariables = [
  "PORT",
  "DUMMYJSON_BASE_URL",
  "FRONTEND_URL"
];

for (const variable of requiredEnvVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing environment variable: ${variable}`);
  }
}

export const env = {
  port: Number(process.env.PORT),
  nodeEnv: process.env.NODE_ENV || "development",
  dummyJsonBaseUrl: process.env.DUMMYJSON_BASE_URL,
  frontendUrl: process.env.FRONTEND_URL
};
