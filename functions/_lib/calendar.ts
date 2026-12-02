import { Busy, HORIZON_DAYS } from '../../src/app/booking';

export interface Env {
  GOOGLE_SERVICE_ACCOUNT: string; // JSON da conta de serviço
  GOOGLE_CALENDAR_ID: string; // agenda da Rosana, compartilhada com o e-mail da conta de serviço
}

const API = 'https://www.googleapis.com/calendar/v3';

const b64url = (data: string | ArrayBuffer): string => {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : new Uint8Array(data);
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

async function accessToken(env: Env): Promise<string> {
  const account = JSON.parse(env.GOOGLE_SERVICE_ACCOUNT);
  const iat = Math.floor(Date.now() / 1000);
  const claims = {
    iss: account.client_email,
    scope: 'https://www.googleapis.com/auth/calendar',
    aud: 'https://oauth2.googleapis.com/token',
    iat,
    exp: iat + 3600,
  };
  const unsigned = `${b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64url(JSON.stringify(claims))}`;
  const pem = String(account.private_key).replace(/-----[^-]+-----|\s/g, '');
  const key = await crypto.subtle.importKey(
    'pkcs8',
    Uint8Array.from(atob(pem), c => c.charCodeAt(0)),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(unsigned));
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${b64url(signature)}`,
    }),
  });
  if (!res.ok) throw new Error(`Google auth falhou: ${res.status}`);
  return (await res.json<{ access_token: string }>()).access_token;
}

export async function busyIntervals(env: Env, now: Date): Promise<Busy[]> {
  const token = await accessToken(env);
  const res = await fetch(`${API}/freeBusy`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      timeMin: now.toISOString(),
      timeMax: new Date(now.getTime() + (HORIZON_DAYS + 2) * 86_400_000).toISOString(),
      timeZone: 'America/Sao_Paulo',
      items: [{ id: env.GOOGLE_CALENDAR_ID }],
    }),
  });
  if (!res.ok) throw new Error(`freeBusy falhou: ${res.status}`);
  const data = await res.json<{ calendars: Record<string, { busy?: Busy[]; errors?: unknown[] }> }>();
  const calendar = data.calendars[env.GOOGLE_CALENDAR_ID];
  if (calendar?.errors?.length) throw new Error('Agenda inacessível: compartilhe com a conta de serviço');
  return calendar?.busy ?? [];
}

export async function createEvent(
  env: Env,
  event: { summary: string; description: string; start: Date; end: Date },
): Promise<void> {
  const token = await accessToken(env);
  const res = await fetch(`${API}/calendars/${encodeURIComponent(env.GOOGLE_CALENDAR_ID)}/events`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      summary: event.summary,
      description: event.description,
      status: 'tentative', // continua ocupando o horário; vira 'confirmed' quando o sinal for pago
      start: { dateTime: event.start.toISOString(), timeZone: 'America/Sao_Paulo' },
      end: { dateTime: event.end.toISOString(), timeZone: 'America/Sao_Paulo' },
    }),
  });
  if (!res.ok) throw new Error(`criar evento falhou: ${res.status}`);
}
