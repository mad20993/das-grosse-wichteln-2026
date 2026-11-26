import { createClient } from '@supabase/supabase-js';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
  auth: { persistSession: false, autoRefreshToken: false }
});
export const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');
export const newToken = () => randomBytes(32).toString('base64url');
const cookieName = 'wichteln_admin';
function signature(value: string) {
  return createHmac('sha256', process.env.SESSION_SECRET!).update(value).digest('base64url');
}
export function makeSession() {
  const value = `${Date.now()}.${randomBytes(24).toString('base64url')}`;
  return `${value}.${signature(value)}`;
}
export function validSession(value?: string) {
  if (!value || !process.env.SESSION_SECRET) return false;
  const parts = value.split('.');
  if (parts.length !== 3) return false;
  const unsigned = `${parts[0]}.${parts[1]}`;
  const expected = Buffer.from(signature(unsigned));
  const actual = Buffer.from(parts[2]);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return false;
  const issued = Number(parts[0]);
  return Number.isFinite(issued) && Date.now() - issued < 8 * 60 * 60 * 1000 && issued <= Date.now() + 60_000;
}
export async function isAdmin() {
  const jar = await cookies();
  return validSession(jar.get(cookieName)?.value);
}
export const adminCookieName = cookieName;
