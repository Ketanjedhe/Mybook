const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ msg: 'No authentication token found' });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded.id;
      next();
    } catch (tokenError) {
      // Specific error for expired tokens
      if (tokenError.name === 'TokenExpiredError') {
        return res.status(401).json({ 
          msg: 'Session expired',
          expired: true
        });
      }
      throw tokenError;
    }
  } catch (err) {
    console.error('Auth Error:', err);
    res.status(401).json({ msg: 'Authentication failed' });
  }
};

module.exports = auth;
