#!/usr/bin/env bash
# Prepara la máquina de la nube: Chrome, FFmpeg y fuentes. Si ya están, no hace nada.
set -e
if ! command -v ffmpeg >/dev/null || ! command -v ffprobe >/dev/null; then
  (sudo -n true 2>/dev/null && S=sudo) || S=
  $S apt-get update -qq && $S apt-get install -y -qq ffmpeg fonts-noto-color-emoji >/dev/null
fi
if [ -z "$CHROME" ] && ! command -v google-chrome >/dev/null && ! command -v chromium >/dev/null && ! command -v chromium-browser >/dev/null; then
  (sudo -n true 2>/dev/null && S=sudo) || S=
  curl -fsSL -o /tmp/chrome.deb https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
  $S apt-get install -y -qq /tmp/chrome.deb >/dev/null
fi
node -v; ffmpeg -version | head -1
( command -v google-chrome || command -v chromium || command -v chromium-browser || echo "$CHROME" )
[ -n "$ELEVENLABS_API_KEY" ] && echo "Clave de ElevenLabs: sí" || echo "Clave de ElevenLabs: NO (los Reels saldrán sin voz)"
