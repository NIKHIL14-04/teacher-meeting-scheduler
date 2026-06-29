import authService from "../services/auth.service.js";

class AuthController {

  // ============================
  // Google Login
  // ============================
  googleLogin(req, res) {

    const role = req.query.role || "candidate";

    const url = authService.getGoogleAuthURL(role);

    return res.redirect(url);

  }

  // ============================
  // Google Callback
  // ============================
  async googleCallback(req, res, next) {

    try {

      const code = req.query.code;
      const role = req.query.state || "candidate";

      const result = await authService.googleCallback(
        code,
        role
      );

      return res.status(200).json({
        success: true,
        token: result.token,
        user: result.user,
      });

    } catch (error) {

      next(error);

    }

  }

  // ============================
  // Current User
  // ============================
  async getMe(req, res, next) {

    try {

      const user = await authService.getCurrentUser(req.user.id);

      return res.json({
        success: true,
        data: user,
      });

    } catch (error) {

      next(error);

    }

  }

  // ============================
  // Logout
  // ============================
  logout(req, res) {

    res.clearCookie("accessToken");

    return res.json({
      success: true,
      message: "Logout Successful",
    });

  }

}

export default new AuthController();