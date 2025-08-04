import { jwtDecode } from 'jwt-decode';

const tokenCache: Record<string, any> = {};

export const decodeJwtToken = (token: string): any => {
  if (tokenCache[token]) {
    return tokenCache[token];
  }
  
  try {
    const decoded = jwtDecode(token);
    tokenCache[token] = decoded;
    return decoded;
  } catch (error) {
    console.error('Error decoding JWT token:', error);
    return null;
  }
};
