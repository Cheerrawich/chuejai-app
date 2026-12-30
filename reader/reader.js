// Called from lib/main_web.dart. Gives the text in a picture.
window.chuejaiRead = async (bytes) => {
  const here = new URL('reader/', document.baseURI).href;
  if (!window.Tesseract) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = here + 'tesseract.min.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }
  // One size for every phone: small text grows, big pictures stay quick.
  const picture = await createImageBitmap(new Blob([bytes]));
  const scale = Math.min(1000 / picture.width, 4000 / picture.height);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  const worker = await Tesseract.createWorker('tha+eng', 1, {
    workerPath: here + 'worker.min.js',
    corePath: here + 'core.wasm.js',
    langPath: here.slice(0, -1),
    workerBlobURL: false,
    cacheMethod: 'none',
  });
  try {
    return (await worker.recognize(canvas)).data.text;
  } finally {
    await worker.terminate();
  }
};
