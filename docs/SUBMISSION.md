# Submission draft — SignBridge Counter
- Pitch: Two-way counter communication: ASL in, English captions + urgency out; staff replies in large text.
- Problem/who: Deaf and hard-of-hearing people at clinic/service counters where no interpreter is present.
- New parts: entire app built during submission period (camera/upload, IRIS 5 proxy, triage, phrase cards, transcript).
- API use: POST /recognize-sign, IRIS 5 selectable model, BLOCKING, single_recognition_mode, hint, caption regions/confidence.
- Try it: live link TBD after hosting; local `npm start` (mock labeled) / with SIGN_SPEAK_API_KEY for live.
- Verification: public repo TBD.

## Video script (≤3:00)
0:00 Problem at a clinic counter, no interpreter.
0:20 Customer signs to camera (consented signer), framing guidance.
0:50 Press Translate → IRIS 5 caption + confidence + urgency badge.
1:20 Staff taps phrase card, large-text reply + speech.
1:50 Upload-clip path + model selector glimpse→gaze.
2:20 Privacy: explicit send, clear transcript, export.
2:45 Close: impact, what is new, Sign-Speak API use.
