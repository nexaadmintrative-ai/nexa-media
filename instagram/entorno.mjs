// Lo que cambia entre el ordenador de Windows y la nube (Linux): dónde está Chrome,
// sus opciones y la clave de ElevenLabs.
import fs from 'node:fs';
import path from 'node:path';

export const CHROME = process.env.CHROME || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].find((r) => fs.existsSync(r)) || 'google-chrome';

// En la nube se ejecuta como root dentro de un contenedor: Chrome necesita --no-sandbox
export const CHROME_EXTRA = process.platform === 'win32' ? [] : ['--no-sandbox', '--disable-dev-shm-usage'];

// Clave de ElevenLabs: variable de entorno (nube) o el .env de tiktok en el ordenador
export function claveElevenLabs() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  const env = 'C:/Nexa/Nexa-Web/tiktok/.env';
  if (fs.existsSync(env)) return fs.readFileSync(env, 'utf8').match(/ELEVENLABS_API_KEY=(.*)/)[1].trim();
  throw new Error('Falta ELEVENLABS_API_KEY');
}
