# Daily plate
A daily dashboard that runs on your phone or tablet: food log, to-do list, water, prayer, notes and a journal with handwriting. Everything stays in the browser's own storage. Sync between devices is optional: it encrypts everything on the device (AES-GCM) and saves it to a separate private repository that the owner of the page makes for it. No log data is ever stored in this repository.

- Food values: USDA National Nutrient Database for Standard Reference, Release 28 (public domain).
- Label reading: [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0), run on the device.
- Athkar: wording and counts from Hisn al-Muslim by Sa'id ibn Ali ibn Wahf al-Qahtani, through [Seen Arabic's Morning and Evening Adhkar DB](https://github.com/Seen-Arabic/Morning-And-Evening-Adhkar-DB) (MIT, Copyright (c) 2024 Seen Arabic).
- Prayer times: [Adhan JS](https://github.com/batoulapps/adhan-js) (MIT, Copyright (c) 2016 Batoul Apps), worked out on the device.
- City list: [GeoNames](https://www.geonames.org) (CC BY 4.0), shortened.
- Fonts: Instrument Sans, Instrument Serif, Patrick Hand SC and DM Mono (SIL Open Font License 1.1).
- Saying a task: [Moonshine](https://github.com/moonshine-ai/moonshine-js) tiny English speech model (MIT, Copyright (c) 2025 Useful Sensors, Inc.) on [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (MIT, Copyright (c) Microsoft Corporation). It runs on the device; recordings are never sent or saved.
- Estimates only, not medical advice.
