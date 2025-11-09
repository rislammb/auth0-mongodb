import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import jwksRsa from "jwks-rsa";
import dotenv from "dotenv";
dotenv.config();

const AUTH0_DOMAIN = process.env.AUTH0_DOMAIN;
const AUTH0_AUDIENCE = process.env.AUTH0_AUDIENCE;

if (!AUTH0_DOMAIN || !AUTH0_AUDIENCE) {
  // file remains, but you must set env vars to use it
  console.warn(
    "Auth0 not configured. Set AUTH0_DOMAIN and AUTH0_AUDIENCE to enable Auth0 verification."
  );
}

const client = jwksRsa({
  jwksUri: `https://${AUTH0_DOMAIN}/.well-known/jwks.json`,
});

function getKey(header: any, callback: any) {
  client.getSigningKey(header.kid, function (err, key) {
    if (err) return callback(err);
    const signingKey = key.getPublicKey();
    callback(null, signingKey);
  });
}

export const verifyAuth0Token = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const auth = req.header("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ message: "No token provided" });

  jwt.verify(
    token,
    getKey as any,
    { audience: AUTH0_AUDIENCE, issuer: `https://${AUTH0_DOMAIN}/` },
    (err, decoded) => {
      if (err)
        return res.status(401).json({ message: "Invalid token", error: err });
      (req as any).user = decoded;
      next();
    }
  );
};
