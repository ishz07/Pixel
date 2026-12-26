# Pixel — Image Metadata Stripper

Pixel is a lightweight, browser-based tool that removes metadata from images by reprocessing them through the HTML Canvas API.

## Features

- Upload images using the file picker.
- Preview selected images.
- View image information:
  - File name
  - MIME type
  - File size
  - Image dimensions
- Strip image metadata through canvas re-encoding.
- Compare original and processed file sizes.
- Download the cleaned image.

## Built With

- HTML5
- CSS3
- JavaScript
- HTML Canvas API
- File API

## How to Use

1. Open Pixel in your browser.
2. Select an image using the file picker.
3. Review the image information.
4. Click **Strip Metadata**.
5. Compare the original and processed file sizes.
6. Download the cleaned image.

## Supported Formats

- JPEG
- PNG
- WebP

## Privacy

Image processing happens locally in the browser. Images are not uploaded to a backend server.

## Limitations

- Metadata removal is performed through canvas re-encoding.
- Output format and file size may vary depending on browser encoding support.
- This tool is designed for image metadata removal, not comprehensive file sanitization.

## License

MIT
