import { google } from "googleapis";
import { oauth2Client, GOOGLE_SCOPES } from "../config/google.js";
import userRepository from "../repositories/user.repository.js";
import { generateAccessToken } from "../utils/jwt.util.js";

class AuthService {

  // ============================
  // Google Login URL
  // ============================
  getGoogleAuthURL(role = "candidate") {

    return oauth2Client.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      scope: GOOGLE_SCOPES,
      state: role
    });

  }

  // ============================
  // Google Callback
  // ============================
  async googleCallback(code, role = "candidate") {

    const { tokens } = await oauth2Client.getToken(code);

    oauth2Client.setCredentials(tokens);

    const oauth2 = google.oauth2({
      auth: oauth2Client,
      version: "v2",
    });

    const { data } = await oauth2.userinfo.get();

    let user = await userRepository.findByEmail(data.email);

    // if (!user) {

    //   user = await userRepository.create({

    //     googleId: data.id,
    //     name: data.name,
    //     email: data.email,
    //     profilePicture: data.picture,

    //     role,

    //     googleAccessToken: tokens.access_token,
    //     googleRefreshToken: tokens.refresh_token,

    //     lastLogin: new Date(),

    //   });

    // } else {

    //   await userRepository.update(user._id, {

    //     googleId: data.id,
    //     profilePicture: data.picture,

    //     role,

    //     googleAccessToken: tokens.access_token,

    //     googleRefreshToken:
    //       tokens.refresh_token || user.googleRefreshToken,

    //     lastLogin: new Date(),

    //   });

    //   user = await userRepository.findById(user._id);

    // }

    if (!user) {
  user = await userRepository.create({
    ...
    role,
  });
} else {
  await userRepository.update(user._id, {
    googleId: data.id,
    profilePicture: data.picture,
    googleAccessToken: tokens.access_token,
    googleRefreshToken:
      tokens.refresh_token || user.googleRefreshToken,
    lastLogin: new Date(),
    // role ko update mat karo
  });
}

    const token = generateAccessToken(user);

    return {
      token,
      user,
    };

  }

  // ============================
  // Current User
  // ============================
  async getCurrentUser(id) {

    return await userRepository.findById(id);

  }

}

export default new AuthService();