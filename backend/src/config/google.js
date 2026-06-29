import dotenv from "dotenv";
dotenv.config();
import { google } from "googleapis";
console.log("GOOGLE:", process.env.GOOGLE_CLIENT_ID);

export const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
);

export const GOOGLE_SCOPES = [
    "openid",
    "email",
    "profile",

    "https://www.googleapis.com/auth/calendar",

    "https://www.googleapis.com/auth/calendar.events"
];


export const calendar = google.calendar({
  version: "v3",
  auth: oauth2Client,
});
