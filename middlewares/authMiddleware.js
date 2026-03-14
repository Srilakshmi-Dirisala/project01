const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
  console.log("token",req.headers.authorization);
  console.log("token1",req.headers.authorization?.split(" ")[0]);
  
    if (!token) {
      console.log("jhsdh");
      
      return res.status(401).json({
        message: "Token required"
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // attach user info to request
    console.log("decodeddecoded",decoded);
    
    req.user = {
      userId: decoded.userId,
      role: decoded.role
    };

    next();

  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};

module.exports = authMiddleware;
