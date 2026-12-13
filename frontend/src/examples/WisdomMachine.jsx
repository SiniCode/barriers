import { useEffect, useState } from 'react'
import { Box, Button, Typography } from '@mui/material'
import { visuallyHidden } from '@mui/utils'
import '@fontsource/press-start-2p/400.css'
import '@fontsource/caveat/400.css'

const proverbs = [
  'He who names variables "x" shall debug alone.',
  'Every cloud has a silver lining, and a monthly bill.',
  'A cookie in hand is worth ten in the browser.',
]

const navy = '#1B1A33'
const gold = '#FFD84D'
const paper = '#FFF8E7'
const paperEdge = '#D9C9A3'
const ink = '#3B2A1A'

const pixelFont = '"Press Start 2P", monospace'
const handFont = 'Caveat, cursive'

// The failing version draws its text on a canvas and shows it as an image.
const toImage = async (font, text, width, height, paint) => {
  await document.fonts.load(font, text)
  const scale = Math.max(2, window.devicePixelRatio || 1)
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(width * scale)
  canvas.height = Math.ceil(height * scale)
  const context = canvas.getContext('2d')
  context.scale(scale, scale)
  context.font = font
  paint(context)
  return { src: canvas.toDataURL('image/png'), width, height }
}

// The button label: 16px pixel font, 24px line height, on the button's own background.
// A transparent background would make the label disappear in light forced colors modes.
const labelText = 'POKE THE SAGE'
const labelFont = `16px ${pixelFont}`

const drawLabel = async () => {
  await document.fonts.load(labelFont, labelText)
  // Measure after the font has loaded, or the width is the fallback font's.
  const measure = document.createElement('canvas').getContext('2d')
  measure.font = labelFont
  const width = Math.ceil(measure.measureText(labelText).width)
  return toImage(labelFont, labelText, width, 24, (context) => {
    context.fillStyle = navy
    context.fillRect(0, 0, width, 24)
    context.fillStyle = gold
    context.textBaseline = 'middle'
    context.fillText(labelText, 0, 12)
  })
}

// The paper slip: 320px wide including its 1px CSS border, 24px padding, 24px handwriting
// font with a 1.3 line height, centered, wrapped word by word like the browser does.
const slipWidth = 318
const slipPadding = 24
const slipLine = 24 * 1.3
const slipFont = `24px ${handFont}`

const wrap = (context, text, maxWidth) =>
  text.split(' ').reduce((lines, word) => {
    const last = lines.at(-1)
    const candidate = last ? `${last} ${word}` : word
    if (last && context.measureText(candidate).width > maxWidth) return [...lines, word]
    return [...lines.slice(0, -1), candidate]
  }, [''])

const drawSlip = async (text) => {
  await document.fonts.load(slipFont, text)
  const measure = document.createElement('canvas').getContext('2d')
  measure.font = slipFont
  const lines = wrap(measure, text, slipWidth - 2 * slipPadding)
  const height = Math.ceil(2 * slipPadding + lines.length * slipLine)
  return toImage(slipFont, text, slipWidth, height, (context) => {
    context.fillStyle = paper
    context.fillRect(0, 0, slipWidth, height)
    context.fillStyle = ink
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    lines.forEach((line, i) => {
      context.fillText(line, slipWidth / 2, slipPadding + (i + 0.5) * slipLine)
    })
  })
}

// Draws an image with draw(arg) when the failing version needs one, otherwise does nothing.
// The previous image stays until the next one is ready, so the slip does not blink out.
const useDrawnImage = (draw, arg) => {
  const [image, setImage] = useState(null)
  useEffect(() => {
    if (!draw) return undefined
    let active = true
    draw(arg).then((result) => {
      if (active) setImage(result)
    })
    return () => {
      active = false
    }
  }, [draw, arg])
  return draw ? image : null
}

// A retro button that never changes its background, so that the failing version's label
// image always matches it. Hover lifts the shadow, pressing pushes the button down.
const buttonStyle = {
  '--variant-containedBg': navy,
  '--variant-containedColor': gold,
  fontFamily: pixelFont,
  fontSize: '1rem',
  lineHeight: 1.5,
  textTransform: 'uppercase',
  borderRadius: 0,
  px: 2.5,
  py: 1.5,
  boxShadow: '4px 4px 0 #000000',
  '@media (hover: hover)': {
    '&:hover': { '--variant-containedBg': navy, boxShadow: '6px 6px 0 #000000' },
  },
  '&:active': { transform: 'translate(2px, 2px)', boxShadow: '2px 2px 0 #000000' },
}

const slipStyle = {
  display: 'block',
  boxSizing: 'border-box',
  maxWidth: '100%',
  bgcolor: paper,
  border: `1px solid ${paperEdge}`,
  boxShadow: '0 3px 8px rgba(0, 0, 0, 0.2)',
  transform: 'rotate(-1.5deg)',
}

// Both versions show the next proverb in a fixed order and announce it with aria-live.
// The failing version's button label and slip are images of text with text
// alternatives that match what they show, so only 1.4.5 fails. The label image has alt text.
// The slip image has alt="" and is followed by the proverb as visually hidden text in the
// live region: Orca does not announce an image added to a live region, even with alt text,
// and the text is announced at once, without waiting for the image to be drawn.
const WisdomMachine = ({ imagesOfText }) => {
  const [count, setCount] = useState(0)
  const proverb = count > 0 ? proverbs[(count - 1) % proverbs.length] : ''
  const label = useDrawnImage(imagesOfText ? drawLabel : null, labelText)
  const slip = useDrawnImage(imagesOfText && proverb ? drawSlip : null, proverb)

  const slipArea = { flex: '1 1 20rem', minWidth: 0 }
  let slipBox
  if (imagesOfText) {
    slipBox = (
      <Box sx={slipArea}>
        {slip && (
          <Box
            component="img"
            src={slip.src}
            alt=""
            width={slip.width}
            height={slip.height}
            sx={{ ...slipStyle, width: `${slip.width + 2}px`, height: 'auto' }}
          />
        )}
        <Typography aria-live="polite" aria-atomic="true" sx={visuallyHidden}>
          {proverb}
        </Typography>
      </Box>
    )
  } else {
    slipBox = (
      <Box aria-live="polite" aria-atomic="true" sx={slipArea}>
        {proverb && (
          <Typography
            key={count}
            sx={{
          ...slipStyle,
          width: '20rem',
          p: 3,
          fontFamily: handFont,
          fontSize: '1.5rem',
          lineHeight: 1.3,
          textAlign: 'center',
          color: ink,
            }}
          >
            {proverb}
          </Typography>
        )}
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 4, p: 1 }}>
      <Button
        variant="contained"
        disableElevation
        onClick={() => setCount((n) => n + 1)}
        sx={buttonStyle}
      >
        {/* Until the label image is ready (a moment, while the font loads), the failing
            version shows text, so that the button is never without a name. */}
        {imagesOfText && label ? (
          <Box
            component="img"
            src={label.src}
            alt="Poke the sage"
            width={label.width}
            height={label.height}
            sx={{ display: 'block' }}
          />
        ) : (
          'Poke the sage'
        )}
      </Button>
      {slipBox}
    </Box>
  )
}

export default WisdomMachine
