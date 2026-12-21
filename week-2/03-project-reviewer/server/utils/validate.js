import mongoose from "mongoose";
import { HttpError } from "./httpError.js";

export function checkId(id, name) {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, `Invalid ${name} id`);
}

export function requireText(value, name, max) {
  if (typeof value !== "string" || !value.trim()) throw new HttpError(400, `${name} is required`);
  if (value.length > max) throw new HttpError(400, `${name} must be at most ${max} characters`);
  return value.trim();
}
