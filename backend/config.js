import dotenv from "dotenv";

dotenv.config({ path: "backend/.env" });

const JWT_USER_PASSWORD = process.env.JWT_USER_PASSWORD;

if (!JWT_USER_PASSWORD) {
  throw new Error("JWT_USER_PASSWORD is missing from backend/.env");
}

const config = {
  JWT_USER_PASSWORD,
};

export default config;
