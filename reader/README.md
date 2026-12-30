Reads Thai and English text from a picture inside the browser. The picture is
never sent anywhere. Copied unchanged from npm, Apache-2.0 (`LICENSE.txt`):

- `tesseract.min.js`, `worker.min.js`: tesseract.js 7.0.0
- `core.wasm.js`: tesseract-core-lstm.wasm.js from tesseract.js-core 6.1.2
- `tha.traineddata.gz`, `eng.traineddata.gz`: `4.0.0_best_int` from
  @tesseract.js-data/tha and /eng 1.0.0 (packages MIT, data Apache-2.0)

`reader.js` is ours. Loaded only when someone picks a picture.
