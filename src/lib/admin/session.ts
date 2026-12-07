// Token da sessão do painel: "<expira-em-ms>.<assinatura HMAC>".
// Só usa Web Crypto, então funciona tanto no proxy quanto nas Server Actions.

export const SESSION_COOKIE = "apae_admin";
export const SESSION_DURATION_MS = 1000 * 60 * 60 * 12; // 12 horas

const encoder = new TextEncoder();

// Trocar ADMIN_PASSWORD (ou ADMIN_SESSION_SECRET) derruba todas as sessões abertas
const sessionSecret = () => process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || "";

const toBase64Url = (bytes: ArrayBuffer) =>
  btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

async function sign(payload: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(sessionSecret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return toBase64Url(await crypto.subtle.sign("HMAC", key, encoder.encode(`apae-admin:${payload}`)));
}

// Comparação em tempo constante, para não vazar a assinatura pelo tempo de resposta
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let index = 0; index < a.length; index++) diff |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return diff === 0;
}

export async function createSessionToken() {
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  return { token: `${expiresAt}.${await sign(String(expiresAt))}`, expiresAt };
}

export async function verifySessionToken(token: string | undefined) {
  if (!token || !sessionSecret()) return false;
  const [expiresAt, signature] = token.split(".");
  if (!expiresAt || !signature || !(Number(expiresAt) > Date.now())) return false;
  return safeEqual(signature, await sign(expiresAt));
}

export async function checkCredentials(username: string, password: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  // Sem ADMIN_USERNAME definido, só a senha é conferida
  const expectedUser = process.env.ADMIN_USERNAME ?? "";
  // Compara as assinaturas (tamanho fixo) em vez dos textos; as duas sempre são conferidas
  const userOk = !expectedUser || safeEqual(await sign(`user:${username.trim().toLowerCase()}`), await sign(`user:${expectedUser.toLowerCase()}`));
  const passwordOk = safeEqual(await sign(`pw:${password}`), await sign(`pw:${expected}`));
  return userOk && passwordOk;
}

export const isAdminConfigured = () => Boolean(process.env.ADMIN_PASSWORD);
