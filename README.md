# SignBridge Counter

Two-way face-to-face communication for Deaf customers and front-desk staff, built for the Sign-Speak IRIS 5 Hackathon.

**Pitch:** A Deaf patient signs to a clinic counter camera; IRIS 5 returns English captions with urgency triage. Staff reply in large text (with optional speech), one-tap phrase cards, and a privacy-clearable transcript.

## Run
```bash
npm test
npm start          # mock mode, clearly labeled
SIGN_SPEAK_API_KEY=... npm start   # live IRIS 5
```
Open http://localhost:8787

## How it uses Sign-Speak
Server-side proxy keeps the API key off the browser. `POST https://api.sign-speak.com/recognize-sign` with `X-api-key`, base64 video payload, `request_class:"BLOCKING"`, `single_recognition_mode:true`, selectable IRIS 5 model (`iris.5.glimpse/glance/view/gaze`) and a clinic-counter hint. Caption regions, log-confidence and timestamps are normalized for display.

## Accessibility & privacy
Large text, keyboard focus rings, aria-live captions, phrase cards for common counter exchanges, no server-side transcript storage, one-click clear. Video is sent only on explicit Translate press. Use only with signer consent.

## Status
Mock mode verified locally. Live mode requires the entrant's API key from client.sign-speak.com after registration/activation; it has not been live-tested yet.
