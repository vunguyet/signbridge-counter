# SignBridge Counter

Two-way face-to-face communication for Deaf customers and front-desk staff, built for the Sign-Speak IRIS 5 Hackathon.

**Pitch:** A Deaf patient signs to a clinic counter camera; IRIS 5 returns English captions with urgency triage. Staff reply in large text (with optional speech), one-tap phrase cards, and a privacy-clearable transcript.

## Run
```bash
npm test
npm start          # mock mode, clearly labeled
SIGN_SPEAK_API_KEY=... npm start   # live IRIS 5 (v1 secret key, Bearer)
SIGN_SPEAK_API=legacy SIGN_SPEAK_API_KEY=... npm start  # legacy key, X-api-key
```
Open http://localhost:8787

## How it uses Sign-Speak
Server-side proxy keeps the API key off the browser. Default v1: `POST https://api.sign-speak.com/v1/sign/translations` with `Authorization: Bearer`, base64 video input, `sign_language:"ase"`, selectable IRIS 5 model (`iris.5.glimpse/glance/view/gaze`) and a clinic-counter hint. Legacy mode (`SIGN_SPEAK_API=legacy`) uses `POST /recognize-sign` with `X-api-key`, `request_class:"BLOCKING"`, `single_recognition_mode:true`. Captions, confidence and timestamps are normalized for display. A connector-helper mode (`SIGN_SPEAK_HELPER=/path/client.py`) keeps the credential outside the repo entirely.

## Accessibility & privacy
Large text, keyboard focus rings, aria-live captions, phrase cards for common counter exchanges, no server-side transcript storage, one-click clear. Video is sent only on explicit Translate press. Use only with signer consent.

## Status
Mock mode and tests (4/4) verified locally. Hackathon registration confirmed and $100 API credit activated 2026-12-19. Live caption verification is pending a fresh approval for the authenticated API call, so no live caption is claimed yet. Static demo replay: https://vunguyet.github.io/signbridge-counter/
