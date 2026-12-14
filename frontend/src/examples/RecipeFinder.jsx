import { useId, useState } from 'react'
import { Box, Card, CardContent, Chip, FormControlLabel, Switch, Typography } from '@mui/material'

const filters = [
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'glutenFree', label: 'Gluten-free' },
  { id: 'peanutFree', label: 'Without peanuts' },
  { id: 'noOven', label: 'No oven needed' },
]

// Each description is two lines long at every card width by default, and three lines long
// with text spacing, so the fixed card height cuts off the allergen line in every layout.
const recipes = [
  {
    name: 'Peanut noodle salad',
    description: 'Cold noodles and crisp vegetables in a peanut dressing.',
    minutes: 15,
    allergens: 'peanuts, wheat, soy',
    tags: ['vegetarian', 'noOven'],
  },
  {
    name: 'Baked sweet potatoes',
    description: 'Soft sweet potatoes filled with black beans and yoghurt.',
    minutes: 50,
    allergens: 'milk',
    tags: ['vegetarian', 'glutenFree', 'peanutFree'],
  },
  {
    name: 'Lemon chicken traybake',
    description: 'Chicken thighs and potatoes roasted with lemon and mustard.',
    minutes: 45,
    allergens: 'mustard',
    tags: ['glutenFree', 'peanutFree'],
  },
  {
    name: 'Tuna and egg wraps',
    description: 'Quick wraps with tuna, boiled egg and crunchy lettuce leaves.',
    minutes: 10,
    allergens: 'fish, egg, wheat',
    tags: ['peanutFree', 'noOven'],
  },
]

// The four values of 1.4.12, as the common text spacing bookmarklets apply them: to every
// element, with !important. The !important is deliberate here. It copies what a user's tool
// does, and without it MUI's own styles would win, because they come later in the page and
// set their own line-height and letter-spacing.
const textSpacing = {
  '&, & *': {
    lineHeight: '1.5 !important',
    letterSpacing: '0.12em !important',
    wordSpacing: '0.16em !important',
  },
  '& p': { marginBottom: '2em !important' },
}

// Shared by the failing and fixed versions, which are separate components: the switch stays
// on when the user switches between them, so the two can be compared directly.
let spacingOn = false

// A recipe finder with filter chips and recipe cards. Both versions look the same with the
// default text spacing. In the failing version two common habits lose text when the spacing
// grows: the chips keep MUI's default single-line label with an ellipsis inside a fixed width,
// and the cards have a fixed height while MUI's Card hides overflow by default. The fixed
// version lets the chip labels wrap and gives the cards a minimum height instead.
const RecipeFinder = ({ fixedSize }) => {
  const [spacing, setSpacing] = useState(spacingOn)
  const [selected, setSelected] = useState([])
  const filterLabelId = useId()

  const handleSpacing = (event) => {
    spacingOn = event.target.checked
    setSpacing(spacingOn)
  }

  const toggleFilter = (id) => {
    setSelected((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    )
  }

  const shown = recipes.filter((recipe) => selected.every((id) => recipe.tags.includes(id)))
  const status =
    shown.length === 0
      ? `No recipes match all the selected filters. Showing 0 of ${recipes.length} recipes.`
      : `Showing ${shown.length} of ${recipes.length} recipes.`

  return (
    <Box>
      <FormControlLabel
        control={<Switch checked={spacing} onChange={handleSpacing} />}
        label="Apply WCAG text spacing to this example"
        sx={{ mb: 2 }}
      />
      <Box sx={spacing ? textSpacing : undefined}>
        <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Recipe finder
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
          <Box role="group" aria-labelledby={filterLabelId} sx={{ flex: { md: '0 0 8rem' } }}>
            <Typography id={filterLabelId} variant="body2" sx={{ fontWeight: 700, mb: 1 }}>
              Show only
            </Typography>
            <Box
              sx={{ display: 'flex', flexDirection: { xs: 'row', md: 'column' }, flexWrap: 'wrap', gap: 1 }}
            >
              {filters.map(({ id, label }) => {
                const pressed = selected.includes(id)
                return (
                  <Chip
                    key={id}
                    label={label}
                    color="primary"
                    variant={pressed ? 'filled' : 'outlined'}
                    aria-pressed={pressed}
                    onClick={() => toggleFilter(id)}
                    sx={{
                      // The same width for every chip, so they line up in a neat column
                      width: '8rem',
                      // The fixed version lets a long label wrap onto more lines, as in MUI's
                      // multiline chip demo. minHeight keeps the default 32px look.
                      ...(!fixedSize && {
                        height: 'auto',
                        minHeight: 32,
                        '& .MuiChip-label': { display: 'block', whiteSpace: 'normal', py: 0.5 },
                      }),
                    }}
                  />
                )
              })}
            </Box>
          </Box>

          <Box sx={{ flex: 1 }}>
            <Typography aria-live="polite" aria-atomic="true" variant="body2" sx={{ mb: 1 }}>
              {status}
            </Typography>
            {shown.length > 0 && (
              <Box
                component="ul"
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: 'minmax(0, 17rem)', sm: 'repeat(2, minmax(0, 17rem))' },
                  gap: 2,
                  m: 0,
                  p: 0,
                  listStyle: 'none',
                }}
              >
                {shown.map((recipe) => (
                  <Card
                    key={recipe.name}
                    component="li"
                    variant="outlined"
                    // MUI's Card hides overflow by default, so a fixed height cuts off text
                    // that no longer fits. minHeight keeps the same look and lets the card grow.
                    sx={{
                      borderColor: 'grey.600',
                      backgroundColor: 'grey.100',
                      ...(fixedSize ? { height: '10rem' } : { minHeight: '10rem' }),
                    }}
                  >
                    <CardContent sx={{ '&:last-child': { pb: 2 } }}>
                      <Typography variant="subtitle1" component="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {recipe.name}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {recipe.description}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 0.5 }}>
                        Ready in {recipe.minutes} minutes
                      </Typography>
                      <Typography variant="body2">
                        <strong>Contains:</strong> {recipe.allergens}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default RecipeFinder
