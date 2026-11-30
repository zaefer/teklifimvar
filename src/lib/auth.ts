import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_DAYS, createSessionToken, verifySessionToken } from "./auth-token";

export { adminConfigured, checkPassword } from "./auth-token";

export async function setSessionCookie() {
  (await cookies()).set(SESSION_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
}

export async function clearSessionCookie() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  return verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Her yönetim sayfasında ve işleminde çağrılır; oturum yoksa giriş sayfasına yollar. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/giris");
}
