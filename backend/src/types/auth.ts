import { Request } from "express";
import { JwtPayload } from "jsonwebtoken";

export interface JwtUserPayload {
  id: string;
}

export interface AuthRequest extends Request {
  user?: JwtPayload | string;
}