import { useId, useState } from 'react'
import { Box, FormControl, FormLabel, NativeSelect, OutlinedInput, SvgIcon, Typography } from '@mui/material'

const prices = { adults: 12, children: 6 }
const groupSize = 10
const groupDiscount = 0.1
const counts = Array.from({ length: 21 }, (_, count) => count)

// The wording is the only difference between the versions: the headings are real headings
// and the labels are properly associated in both.
const wording = {
  vague: {
    hours: 'Dino-Soar Through Our Doors',
    tours: 'Fossil Footsteps',
    cafe: 'Herbivores & Carnivores',
    tickets: 'Dino-Deals',
    adults: 'How many?',
    children: 'How many?',
    total: 'The damage',
  },
  descriptive: {
    hours: 'Opening hours',
    tours: 'Guided tours',
    cafe: 'Café',
    tickets: 'Ticket prices',
    adults: 'Number of adults',
    children: 'Number of children',
    total: 'Total price',
  },
}

// With a name the icon is an image with a text alternative, without one it is hidden from
// screen readers. Not SvgIcon's titleAccess: its <title> element also shows as a tooltip.
const DinosaurIcon = ({ name, ...props }) => (
  <SvgIcon
    {...props}
    role={name ? 'img' : undefined}
    aria-label={name}
    aria-hidden={name ? undefined : true}
  >
    <path d="M1 18c1-3 3-5 6-5.5 1.5-2 4-2.5 6-1.5l1.5.7c.8-1.5 1.3-3 1.6-5C16.5 4.8 17.8 4 19.2 4 21 4 22.5 5 22.5 6.2c0 .8-.8 1.3-1.8 1.3h-1.4c-.3 3.5-1.2 6.5-2.8 8.5v5h-2.5v-3.2c-1.2.3-2.8.3-4 0V21H7.5v-4c-2-.2-4.5 0-6.5 1z" />
  </SvgIcon>
)

// The borders also keep the cards apart in forced colors, where the backgrounds are dropped.
const Section = ({ heading, wide, children }) => (
  <Box
    sx={{
      bgcolor: 'common.white',
      border: 1,
      borderColor: '#B9A87E',
      borderRadius: 2,
      p: 2,
      gridColumn: wide ? '1 / -1' : undefined,
    }}
  >
    <Typography variant="subtitle1" component="h5" sx={{ fontWeight: 700, color: '#35502B', mb: 0.5 }}>
      {heading}
    </Typography>
    {children}
  </Box>
)

// The label is above the field instead of floating inside it, so that the icon fits in it.
const CountField = ({ label, iconSize, iconName, value, onChange }) => {
  const id = useId()
  return (
    <FormControl sx={{ minWidth: '11rem' }}>
      <FormLabel
        htmlFor={id}
        sx={{ display: 'flex', alignItems: 'flex-end', gap: 1, mb: 0.5, color: 'text.primary' }}
      >
        {label}{' '}
        <DinosaurIcon name={iconName} sx={{ fontSize: iconSize }} />
      </FormLabel>
      <NativeSelect
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        input={<OutlinedInput size="small" />}
        inputProps={{ id }}
      >
        {counts.map((count) => (
          <option key={count} value={count}>
            {count}
          </option>
        ))}
      </NativeSelect>
    </FormControl>
  )
}

const DinosaurMuseum = ({ vague }) => {
  const [adults, setAdults] = useState(0)
  const [children, setChildren] = useState(0)
  const text = vague ? wording.vague : wording.descriptive

  const discounted = adults + children >= groupSize
  const fullPrice = adults * prices.adults + children * prices.children
  const total = discounted ? fullPrice * (1 - groupDiscount) : fullPrice

  return (
    <Box
      sx={{
        display: 'grid',
        // One column on narrow screens, so that the page reflows
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(12rem, 100%), 1fr))',
        gap: 1.5,
        bgcolor: '#F4EEDC',
        borderRadius: 2,
        p: 1.5,
      }}
    >
      <Typography
        variant="h5"
        component="h4"
        sx={{
          gridColumn: '1 / -1',
          bgcolor: '#35502B',
          color: 'common.white',
          fontWeight: 700,
          textAlign: 'center',
          borderRadius: 2,
          px: 2,
          py: 2,
        }}
      >
        The Dinosaur Museum
      </Typography>

      <Section heading={text.hours}>
        <Typography>Tuesday to Sunday, 10:00–17:00. On Mondays the skeletons rest.</Typography>
      </Section>

      <Section heading={text.tours}>
        <Typography>At 11:00 and 14:00, starting at the triceratops. About 45 minutes.</Typography>
      </Section>

      <Section heading={text.cafe}>
        <Typography>Soup, sandwiches and swamp-green smoothies on the ground floor.</Typography>
      </Section>

      <Section heading={text.tickets} wide>
        <Typography sx={{ mb: 1.5 }}>
          Adults €{prices.adults}, children under 16 €{prices.children}. Groups of {groupSize} or
          more get {groupDiscount * 100}% off. For groups of more than {counts.length - 1}, special
          deals are available at the museum&apos;s entrance.
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 2 }}>
          <CountField
            label={text.adults}
            iconName={vague ? 'Big dinosaur' : undefined}
            iconSize="2.25rem"
            value={adults}
            onChange={setAdults}
          />
          <CountField
            label={text.children}
            iconName={vague ? 'Small dinosaur' : undefined}
            iconSize="1.25rem"
            value={children}
            onChange={setChildren}
          />
        </Box>
        <Typography
          aria-live="polite"
          aria-atomic="true"
          variant="h6"
          component="p"
          sx={{ mt: 2, pt: 1, borderTop: '2px dashed #B9A87E', fontWeight: 700 }}
        >
          {text.total}: €{total.toFixed(2)}
          {discounted && ' (group discount included)'}
        </Typography>
      </Section>
    </Box>
  )
}

export default DinosaurMuseum
