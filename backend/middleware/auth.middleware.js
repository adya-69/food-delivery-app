const jwt = require("jsonwebtoken");
const User = require("../models/User");

function requireAuth() {
  return async (req, res, next) => {
    try {
      const auth = req.headers.authorization || "";
      const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
      if (!token) return res.status(401).json({ message: "Unauthorized" });

      const payload = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(payload.sub).select("_id name email address phone isAdmin favorites");
      if (!user) return res.status(401).json({ message: "Unauthorized" });

      req.user = user;
      next();
    } catch {
      return res.status(401).json({ message: "Unauthorized" });
    }
  };
}

function requireAdmin() {
  return (req, res, next) => {
    if (!req.user?.isAdmin) return res.status(403).json({ message: "Admin access required" });
    next();
  };
}

module.exports = { requireAuth, requireAdmin };

