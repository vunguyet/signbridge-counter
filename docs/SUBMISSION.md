# Submission draft — SignBridge Counter
- Pitch: Two-way counter communication: ASL in, English captions + urgency out; staff replies in large text.
- Problem/who: Deaf and hard-of-hearing people at clinic/service counters where no interpreter is present.
- New parts: entire app built during submission period (camera/upload, IRIS 5 proxy, triage, phrase cards, transcript).
- API use: POST /v1/sign/translations (Bearer secret key), IRIS 5 selectable model, hint, captions/confidence; legacy /recognize-sign supported.
- Try it: https://vunguyet.github.io/signbridge-counter/ (static replay, labeled); local `npm start` (mock labeled) / with SIGN_SPEAK_API_KEY for live v1.
- Verification: https://github.com/vunguyet/signbridge-counter (MIT)
- Video: demo/signbridge-demo.mp4 (1:28 captioned slides; YouTube upload pending parent browser)
- Title: SignBridge Counter — two-way Deaf reception counter
- Final fields ready except Video URL.
- Live status: VERIFIED 2026-12-20. iris-continuous.mp4 via iris.5.glance returned "Yesterday was so cold, but today it felt like summer. The weather couldn't decide." confidence 0.998, no 402. See docs/METRICS.md.

## Video script (≤3:00)
0:00 Problem at a clinic counter, no interpreter.
0:20 Customer signs to camera (consented signer), framing guidance.
0:50 Press Translate → IRIS 5 caption + confidence + urgency badge.
1:20 Staff taps phrase card, large-text reply + speech.
1:50 Upload-clip path + model selector glimpse→gaze.
2:20 Privacy: explicit send, clear transcript, export.
2:45 Close: impact, what is new, Sign-Speak API use.
