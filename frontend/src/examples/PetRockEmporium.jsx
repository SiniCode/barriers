import { useId, useRef, useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Link,
  Radio,
  RadioGroup,
  ToggleButton,
  Typography,
} from '@mui/material'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import { visuallyHidden } from '@mui/utils'
import { focusHighlight } from '../focusHighlight.js'

const tricks = ['Sit', 'Stay', 'Play dead']

const rocks = [
  {
    name: 'Granite Gary',
    description: 'Disapproves of everything, especially Mondays.',
    personality: 'Grumpy',
    texture: 'Rough',
    color: 'Gray',
    size: 'Lap',
    price: 12,
  },
  {
    name: 'Pebble Pam',
    description: 'Fits in a pocket and brightens any day.',
    personality: 'Cheerful',
    texture: 'Smooth',
    color: 'Sandy',
    size: 'Pocket',
    price: 4,
  },
  {
    name: 'Professor Boulderdash',
    description: 'Has been thinking about the same question for ten thousand years.',
    personality: 'Philosophical',
    texture: 'Bumpy',
    color: 'Speckled',
    size: 'Garden',
    price: 38,
  },
  {
    name: 'Sir Snoozalot',
    description: 'Has not opened its eyes since the Ice Age.',
    personality: 'Sleepy',
    texture: 'Smooth',
    color: 'Black',
    size: 'Lap',
    price: 9,
  },
  {
    name: 'Madame Marbella',
    description: 'Faints at the slightest breeze. Luckily, it is already lying down.',
    personality: 'Dramatic',
    texture: 'Smooth',
    color: 'Pink',
    size: 'Pocket',
    price: 15,
  },
  {
    name: 'Mossimo',
    description: 'Hides under its moss when visitors come.',
    personality: 'Shy',
    texture: 'Mossy',
    color: 'Gray',
    size: 'Garden',
    price: 22,
  },
  {
    name: 'Winky',
    description: 'Always winking. Nobody knows why.',
    personality: 'Cheerful',
    texture: 'Bumpy',
    color: 'Sandy',
    size: 'Pocket',
    price: 6,
  },
  {
    name: 'The Big One',
    description: 'Naps all day. To be fair, it has no other options.',
    personality: 'Sleepy',
    texture: 'Rough',
    color: 'Gray',
    size: 'Do not lift',
    price: 49,
  },
  {
    name: 'Obsidian Olive',
    description: 'Stares at you. Dramatically.',
    personality: 'Dramatic',
    texture: 'Smooth',
    color: 'Black',
    size: 'Lap',
    price: 27,
  },
  {
    name: 'Crumbly Colin',
    description: 'Very gentle. Please do not squeeze.',
    personality: 'Shy',
    texture: 'Bumpy',
    color: 'Sandy',
    size: 'Pocket',
    price: 3,
  },
  {
    name: 'Speckled Sally',
    description: 'Loves rain and grows a little extra moss to celebrate.',
    personality: 'Cheerful',
    texture: 'Mossy',
    color: 'Speckled',
    size: 'Garden',
    price: 18,
  },
  {
    name: 'Socrocks',
    description: 'Answers every question with another question.',
    personality: 'Philosophical',
    texture: 'Smooth',
    color: 'Gray',
    size: 'Pocket',
    price: 8,
  },
]

// Checkbox groups: a rock matches a group if it has any of the checked options, and an
// empty group matches every rock.
const checkboxGroups = [
  {
    key: 'personality',
    label: 'Personality',
    options: ['Grumpy', 'Sleepy', 'Philosophical', 'Dramatic', 'Shy', 'Cheerful'],
  },
  { key: 'texture', label: 'Texture', options: ['Smooth', 'Rough', 'Bumpy', 'Mossy'] },
  { key: 'color', label: 'Color', options: ['Gray', 'Sandy', 'Black', 'Speckled', 'Pink'] },
  { key: 'size', label: 'Size', options: ['Pocket', 'Lap', 'Garden', 'Do not lift'] },
  { key: 'tricks', label: 'Tricks', options: tricks },
]

const priceOptions = [
  { value: 'any', label: 'Any price', max: Infinity },
  { value: '10', label: 'Up to 10 pebbles', max: 10 },
  { value: '25', label: 'Up to 25 pebbles', max: 25 },
]

const sortOptions = [
  { value: 'name', label: 'Name', compare: (a, b) => a.name.localeCompare(b.name) },
  { value: 'priceUp', label: 'Price, lowest first', compare: (a, b) => a.price - b.price },
  { value: 'priceDown', label: 'Price, highest first', compare: (a, b) => b.price - a.price },
]

const noFilters = {
  personality: [],
  texture: [],
  color: [],
  size: [],
  tricks: [],
  price: 'any',
}

const matchesRock = (rock, filters) =>
  checkboxGroups.every(({ key }) => {
    const checked = filters[key]
    // Every rock knows every trick
    if (checked.length === 0 || key === 'tricks') return true
    return checked.includes(rock[key])
  }) &&
  rock.price <= priceOptions.find(({ value }) => value === filters.price).max

// The same filter groups in both versions: only the way past them differs.
// Checkbox groups are a fieldset named by its legend: FormGroup adds no role of its own.
const CheckboxFilter = ({ label, options, checked, onToggle }) => (
  <FormControl component="fieldset">
    <FormLabel component="legend" sx={{ fontWeight: 700, color: 'text.primary' }}>
      {label}
    </FormLabel>
    <FormGroup>
      {options.map((option) => (
        <FormControlLabel
          key={option}
          control={<Checkbox checked={checked.includes(option)} onChange={() => onToggle(option)} />}
          label={option}
        />
      ))}
    </FormGroup>
  </FormControl>
)

// RadioGroup has role="radiogroup", which needs a name of its own: a legend would name
// only a fieldset around it. The label is a div, because a label element cannot point to
// a group. RadioGroup gives its radios a unique name attribute when it has none.
const RadioFilter = ({ label, options, value, onChange }) => {
  const labelId = useId()
  return (
    <FormControl>
      <FormLabel id={labelId} component="div" sx={{ fontWeight: 700, color: 'text.primary' }}>
        {label}
      </FormLabel>
      <RadioGroup
        aria-labelledby={labelId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <FormControlLabel key={option.value} value={option.value} control={<Radio />} label={option.label} />
        ))}
      </RadioGroup>
    </FormControl>
  )
}

// A pet rock shop with a long filter panel before the results: 25 tab stops, as on many
// real shop pages, where the same panel repeats on every category and results page.
// The failing version has no way past the panel: no skip link, and "Results" and the rock
// names look like headings but are plain paragraphs, so screen reader users cannot jump to
// them with heading navigation either (either would be a bypass mechanism, H69).
// The fixed version adds a skip link that is visible when focused, and real headings.
const PetRockEmporium = ({ noBypass }) => {
  const [filters, setFilters] = useState(noFilters)
  const [sort, setSort] = useState('name')
  const [favorites, setFavorites] = useState([])
  const resultsRef = useRef(null)
  const resultsId = useId()

  const toggleOption = (key, option) => {
    setFilters((previous) => ({
      ...previous,
      [key]: previous[key].includes(option)
        ? previous[key].filter((item) => item !== option)
        : [...previous[key], option],
    }))
  }

  const setFilter = (key, value) => setFilters((previous) => ({ ...previous, [key]: value }))

  const toggleFavorite = (name) => {
    setFavorites((previous) =>
      previous.includes(name) ? previous.filter((item) => item !== name) : [...previous, name],
    )
  }

  // The skip link moves focus itself instead of following its href. A followed #fragment
  // would change the page's URL, and the router would treat it as navigation.
  const skipToResults = (event) => {
    event.preventDefault()
    resultsRef.current.focus()
  }

  const shown = rocks
    .filter((rock) => matchesRock(rock, filters))
    .sort(sortOptions.find(({ value }) => value === sort).compare)
  const status =
    shown.length === 0
      ? `No rocks match all the selected filters. Showing 0 of ${rocks.length} rocks.`
      : `Showing ${shown.length} of ${rocks.length} rocks.`

  return (
    <Box>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 2 }}>
        The Pet Rock Emporium
      </Typography>
      {!noBypass && (
        <Link
          href={`#${resultsId}`}
          onClick={skipToResults}
          sx={{
            display: 'inline-block',
            mb: 2,
            '&:not(:focus)': visuallyHidden,
          }}
        >
          Skip to results
        </Link>
      )}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
        <Box
          sx={{
            flex: { md: '0 0 12rem' },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 2,
          }}
        >
          {checkboxGroups.map(({ key, label, options }) => (
            <CheckboxFilter
              key={key}
              label={label}
              options={options}
              checked={filters[key]}
              onToggle={(option) => toggleOption(key, option)}
            />
          ))}
          <RadioFilter
            label="Price"
            options={priceOptions}
            value={filters.price}
            onChange={(value) => setFilter('price', value)}
          />
          <RadioFilter label="Sort by" options={sortOptions} value={sort} onChange={setSort} />
          <Button variant="outlined" onClick={() => setFilters(noFilters)}>
            Clear filters
          </Button>
        </Box>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          {/* Programmatic focus target of the skip link. A heading is not an interactive
              component, so it needs no focus indicator, but the fading highlight shows
              sighted users where they landed. The negative margin keeps the text in line
              with the status and the cards. */}
          <Typography
            id={noBypass ? undefined : resultsId}
            ref={noBypass ? undefined : resultsRef}
            tabIndex={noBypass ? undefined : -1}
            variant="subtitle1"
            component={noBypass ? 'p' : 'h5'}
            sx={{ fontWeight: 700, px: 1, mx: -1, borderRadius: 1, ...focusHighlight }}
          >
            Results
          </Typography>
          <Typography aria-live="polite" aria-atomic="true" variant="body2" sx={{ mb: 1 }}>
            {status}
          </Typography>
          {shown.length > 0 && (
            <Box
              component="ul"
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
                gap: 2,
                m: 0,
                p: 0,
                listStyle: 'none',
              }}
            >
              {shown.map((rock) => {
                const favorite = favorites.includes(rock.name)
                return (
                  <Card
                    key={rock.name}
                    component="li"
                    variant="outlined"
                    sx={{ borderColor: 'grey.600', backgroundColor: 'grey.100' }}
                  >
                    <CardContent sx={{ '&:last-child': { pb: 2 } }}>
                      <Typography
                        variant="subtitle1"
                        component={noBypass ? 'p' : 'h6'}
                        sx={{ fontWeight: 700, mb: 0.5 }}
                      >
                        {rock.name}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {rock.description}
                      </Typography>
                      <Typography variant="body2">
                        {rock.personality}, {rock.texture.toLowerCase()}, {rock.color.toLowerCase()}
                      </Typography>
                      <Typography variant="body2">
                        Size: {rock.size.toLowerCase()}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {rock.price} shiny pebbles
                      </Typography>
                      {/* ToggleButton sets aria-pressed. The hidden rock name tells the
                          buttons apart; the accessible name starts with the visible label. */}
                      <ToggleButton
                        value={rock.name}
                        selected={favorite}
                        onChange={() => toggleFavorite(rock.name)}
                        size="small"
                        sx={{ textTransform: 'none', gap: 0.5, mt: 1 }}
                      >
                        {favorite ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
                        Favorite{' '}
                        <Box component="span" sx={visuallyHidden}>
                          {rock.name}
                        </Box>
                      </ToggleButton>
                    </CardContent>
                  </Card>
                )
              })}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  )
}

export default PetRockEmporium
