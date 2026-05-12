export interface JwtPayloadShape {
  sub?: string;
  login?: string;
}

export function decodeJwtPayload(token: string): JwtPayloadShape | null {
  try {
    const parts = token.split('.');
    if (parts.length < 2 || !parts[1]) {
      return null;
    }
    let payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const pad = payload.length % 4;
    if (pad) {
      payload += '='.repeat(4 - pad);
    }
    const json = atob(payload);
    return JSON.parse(json) as JwtPayloadShape;
  } catch {
    return null;
  }
}
