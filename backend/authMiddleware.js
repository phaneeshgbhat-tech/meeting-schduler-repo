import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Access Denied. No token supplied.' });
  }

  try {
    const verified = jwt.verify(token, 'YOUR_JWT_SUPER_SECRET_KEY');
    req.user = verified; // Attaches the verified user ID payload to the request object
    next();
  } catch (err) {
    res.status(400).json({ error: 'Invalid or expired authentication token.' });
  }
};