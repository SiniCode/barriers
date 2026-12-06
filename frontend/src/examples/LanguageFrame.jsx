import ExampleFrame from '../components/ExampleFrame.jsx'

// 3.1.1 applies to a whole page, so the example is a small separate document
// shown in an iframe. The iframe has its own <html lang>, independent of this page.
const finnishDocument = (lang) => `<!doctype html>
<html${lang ? ` lang="${lang}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Revontulet</title>
<style>
  body { font-family: Roboto, Arial, sans-serif; line-height: 1.5; margin: 1rem; color: #212121; }
  h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
  p { margin: 0; }
</style>
</head>
<body>
<h1>Revontulet</h1>
<p>Vanhan tarinan mukaan revontulet syntyvät, kun tulikettu juoksee tuntureilla ja sen häntä lennättää kipinöitä taivaalle.</p>
</body>
</html>`

const LanguageFrame = ({ lang }) => (
  <ExampleFrame title="Example page in Finnish" srcDoc={finnishDocument(lang)} />
)

export default LanguageFrame
