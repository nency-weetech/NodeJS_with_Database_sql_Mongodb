import jwt from 'jsonwebtoken';
import User from '../models/user.js';

const verifyJWT = async (req, res, next) => {
  let token;

  if ( req.headers.cookie ||req.headers.authorization ) {
    try {
      
      token = req.headers.cookie.split('=')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET );

      const user = await User.findById(decoded.userId, {
        attributes: { exclude: ['password'] }
      });

      req.session.user = {
        _id: user._id,
        email: user.email
      };

      req.user = user;
      if (!req.user) {
        return res.status(401).json({ success: false, error: "User belonging to this token no longer exists." });
      }

      next();

    } catch (error) {
      console.error(error.message);
      return res.status(401).json({ success: false, error: "Not authorized, token validation failed." });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, error: "Not authorized, token missing." });
  }
};



export {verifyJWT};