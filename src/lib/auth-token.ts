import crypto from "node:crypto";
import { envValue } from "@/config/env-value";

/** Oturum belirteci yardımcıları (proxy ve sunucu kodu ortak kullanır). */

export const SESSION_COOKIE = "tv_admin";
export const SESSION_DAYS = 14;

function secret(): string | null {
  const s = envValue(process.env.SESSION_SECRET);
  return s.length >= 32 ? s : null;
}

export function adminConfigured(): boolean {
  return Boolean(envValue(process.env.ADMIN_PASSWORD)) && Boolean(secret());
}

function sign(payload: string, key: string) {
  return crypto.createHmac("sha256", key).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function checkPassword(input: string): boolean {
  // Hostinger panelinden kopyalanırken eklenen baştaki/sondaki boşluklar giriş yapmayı engellemesin.
  const expected = envValue(process.env.ADMIN_PASSWORD);
  if (!expected) return false;
  return safeEqual(input.trim(), expected);
}

export function createSessionToken(): string {
  const key = secret();
  if (!key) throw new Error("SESSION_SECRET en az 32 karakter olmalı.");
  const exp = Date.now() + SESSION_DAYS * 86400_000;
  const payload = `admin.${exp}`;
  return `${payload}.${sign(payload, key)}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  const key = secret();
  if (!token || !key) return false;
  const idx = token.lastIndexOf(".");
  if (idx < 0) return false;
  const payload = token.slice(0, idx);
  const sig = token.slice(idx + 1);
  if (!safeEqual(sig, sign(payload, key))) return false;
  const exp = Number(payload.split(".")[1]);
  return Number.isFinite(exp) && exp > Date.now();
}
