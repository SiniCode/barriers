import { Box, Typography } from '@mui/material'

const dishes = [
  { name: 'Acorn pancakes with blackberry jam', price: '€4.50' },
  { name: 'Crunchy leaf salad', price: '€2.80' },
  { name: 'Dandelion tea', price: '€2.20' },
  { name: 'Hibernation special: a very long nap', price: 'free' },
]

// The failing version sizes its text in viewport units, so that it "fits the board" at any
// window width. Zooming makes the viewport narrower in CSS pixels, so vw text keeps its size
// on screen instead of growing. Both versions use the same numbers: in a 1600px wide window
// 1vw = 16px = 1rem, so they look the same there.
const sizes = (viewportText) => ({
  heading: viewportText ? '1.25vw' : '1.25rem',
  text: viewportText ? '1.125vw' : '1.125rem',
})

const HedgehogCafe = ({ viewportText }) => {
  const { heading, text } = sizes(viewportText)

  return (
    <Box
      sx={{
        bgcolor: '#26332C',
        color: '#F5F1E6',
        border: '0.5rem solid #8B5A2B',
        borderRadius: 1,
        p: 3,
      }}
    >
      <Typography component="h4" sx={{ fontSize: heading, fontWeight: 700, lineHeight: 1.3, mb: 2 }}>
        Today at the Hedgehog Café
      </Typography>
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {dishes.map(({ name, price }) => (
          <Box
            component="li"
            key={name}
            sx={{
              display: 'flex',
              alignItems: 'baseline',
              columnGap: 2,
              py: 0.5,
              borderBottom: '1px dashed rgba(245, 241, 230, 0.4)',
            }}
          >
            <Typography component="span" sx={{ flex: '1 1 auto', minWidth: 0, fontSize: text, lineHeight: 1.5 }}>
              {name}
            </Typography>
            <Typography
              component="span"
              sx={{ flexShrink: 0, textAlign: 'right', fontSize: text, lineHeight: 1.5 }}
            >
              {price}
            </Typography>
          </Box>
        ))}
      </Box>
      <Typography sx={{ fontSize: text, lineHeight: 1.5, fontStyle: 'italic', mt: 2 }}>
        Please do not pet the staff.
      </Typography>
    </Box>
  )
}

export default HedgehogCafe
