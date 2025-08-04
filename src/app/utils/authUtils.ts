// utils/authUtils.ts
import { decodeJwtToken } from "./jwtUtils";

export const getAuthInfo = () => {
  const token = localStorage.getItem("auth_token");

  if (!token) return null;

  const decoded = decodeJwtToken(token);

  if (!decoded) return null;

  return {
    token,
    tenantId: decoded.tenantId,
    userId: decoded.userId,
    role: decoded.role,
    name: decoded.name || decoded.username,
    email: decoded.email,
    companyName: decoded.companyName,
  };
};
export function isTokenValid(): boolean {
  if (typeof window === "undefined") return false;

  const token = localStorage.getItem("auth_token");
  if (!token) return false;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const currentTime = Math.floor(Date.now() / 1000);

    return payload.exp && payload.exp > currentTime;
  } catch (e) {
    return false;
  }
}
