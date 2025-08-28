import jwt from 'jsonwebtoken';
import authConfin from '../../config/auth.js';
import { request } from 'express';

function authMiddleware(req, res, next) {
  const authToken = req.headers.authorization;

  if (!authToken) {
    return res.status(401).json({ error: 'Token not provided' });
  }
  const token = authToken.split(' ')[1];

  try {
    jwt.verify(token, authConfin.secret, (err, decoded) => {
      if (err) {
        throw new Error('Token invalid');
      }

      request.userId = decoded.id;
      request.userName = decoded.name;
    });
  } catch (err) {
    return res.status(401).json({ error: 'Token is invalid' });
  }
  return next();
}

export default authMiddleware;
