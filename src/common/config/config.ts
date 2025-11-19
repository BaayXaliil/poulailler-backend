import * as dotenv from 'dotenv';
dotenv.config();

export const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/poulailler';
export const JWT_SECRET = process.env.JWT_SECRET;
export const PORT = process.env.PORT || 3000;