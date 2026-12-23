import { PDFDocument, rgb, LineCapStyle } from 'pdf-lib';
import ReactNativeBlobUtil from 'react-native-blob-util';

export async function saveAnnotations(uri, pageNumber, items, baseWidth) {
  const source = uri.startsWith('file://')
    ? uri.replace('file://', '')
    : ReactNativeBlobUtil.fs.asset('book.pdf');

  const base64 = await ReactNativeBlobUtil.fs.readFile(source, 'base64');
  const pdfDoc = await PDFDocument.load(base64);
  const page = pdfDoc.getPages()[pageNumber - 1];
  const { width, height } = page.getSize();
  const s = width / baseWidth;

  items.forEach(item => {
    if (item.type === 'text') {
      page.drawText(item.text, {
        x: item.x * s,
        y: height - item.y * s,
        size: 40 * s,
        color: rgb(0, 0, 0),
      });
      return;
    }
    const marker = item.type === 'highlight';
    page.drawSvgPath(item.d, {
      x: 0,
      y: height,
      scale: s,
      borderColor: marker ? rgb(1, 0.9, 0) : rgb(1, 0, 0),
      borderWidth: marker ? 40 : 8,
      borderOpacity: marker ? 0.4 : 1,
      borderLineCap: LineCapStyle.Round,
    });
  });

  const path = `${
    ReactNativeBlobUtil.fs.dirs.DocumentDir
  }/book-${Date.now()}.pdf`;
  await ReactNativeBlobUtil.fs.writeFile(
    path,
    await pdfDoc.saveAsBase64(),
    'base64',
  );
  return `file://${path}`;
}
