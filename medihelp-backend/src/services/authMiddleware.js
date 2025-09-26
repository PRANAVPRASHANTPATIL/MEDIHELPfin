const { requireAuth } = require("@clerk/clerk-sdk-node");

function authMiddleware(req, res, next) {
  try {
    requireAuth()(req, res, () => {
      console.log("Backend Clerk userId:", req.auth.userId); // Debug
      req.userId = req.auth.userId;
      next();
    });
  } catch (err) {
    console.error("Auth error:", err.message);
    res.status(401).json({ error: "Unauthenticated" });
  }
}

module.exports = authMiddleware;