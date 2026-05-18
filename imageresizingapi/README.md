# Image Processing API

A Node/TypeScript app that resizes JPGs from the 'images/' folder and caches the result so it’s faster next time.

## How to run

using the terminal: 
npm install
npm run build
npm start
-

Server runs on http://localhost:3000.

## Main endpoint

GET /api/images

Example:

http://localhost:3000/api/images?filename=fjord.jpg&width=200&height=200

What it does:

1. Checks the params.
2. Looks for a cached file in 'images/thumbs/'.
3. If not there, it creates it and saves it.

## Valid params

'filename' = jpg file inside 'images/'
'width' = positive int
'height' = positive int

## Handy scripts

'npm run dev' live reload dev server
'npm run build' build TypeScript
'npm start' run compiled server
'npm test' run tests
'npm run lint' run ESLint
'npm run format' run Prettier

## Notes

- Only .jpg files are supported.
- Cached files are named like 'fjord_200x200.jpg'.
