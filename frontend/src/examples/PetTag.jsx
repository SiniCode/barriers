import { useState } from 'react'
import { Box, TextField, Typography } from '@mui/material'
import PetsIcon from '@mui/icons-material/Pets'

const brass = '#F4E3B5'
const brassEdge = '#8A6D1F'
const brown = '#2B1C17'

const autocomplete = {
  broken: { ownerName: undefined, ownerPhone: 'email', petName: 'given-name', favoriteTreat: undefined },
  fixed: { ownerName: 'given-name', ownerPhone: 'tel', petName: undefined, favoriteTreat: undefined },
}

const Group = ({ legend, children }) => (
  <Box component="fieldset" sx={{ border: 0, m: 0, p: 0, minWidth: 0 }}>
    <Typography component="legend" sx={{ fontWeight: 700, mb: 1.5, p: 0 }}>
      {legend}
    </Typography>
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>{children}</Box>
  </Box>
)

// A form for a pet's collar tag, with a preview that updates as you type. There is no
// <form> and no submit button: nothing is saved or sent.
const PetTag = ({ broken }) => {
  const [values, setValues] = useState({ ownerName: '', ownerPhone: '', petName: '', favoriteTreat: '' })
  const auto = broken ? autocomplete.broken : autocomplete.fixed

  const field = (key) => ({
    name: key,
    value: values[key],
    autoComplete: auto[key],
    onChange: (event) => setValues((old) => ({ ...old, [key]: event.target.value })),
    fullWidth: true,
  })

  const petName = values.petName.trim() || 'Pet\'s name'
  const favoriteTreat = values.favoriteTreat.trim()
  const ownerName = values.ownerName.trim() || 'my human'
  const phone = values.ownerPhone.trim()

  return (
    <>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 14rem), 1fr))',
          gap: 3,
          maxWidth: '36rem',
        }}
      >
        <Group legend="About you">
          <TextField label="First name" {...field('ownerName')} />
          <TextField label="Phone number" type="tel" {...field('ownerPhone')} />
        </Group>
        <Group legend="About your pet">
          <TextField label="Pet's name" {...field('petName')} />
          <TextField label="Favorite treat" {...field('favoriteTreat')} />
        </Group>
      </Box>

      <Typography variant="subtitle1" component="h4" sx={{ fontWeight: 700, mt: 3, mb: 1 }}>
        Tag preview
      </Typography>
      <Box
        sx={{
          maxWidth: '20rem',
          p: 2.5,
          bgcolor: brass,
          color: brown,
          border: `3px solid ${brassEdge}`,
          borderRadius: '2rem',
          textAlign: 'center',
        }}
      >
        <Typography sx={{ fontSize: '1.25rem', fontWeight: 700 }}>{petName}</Typography>
        {favoriteTreat && <Typography>Favorite treat: {favoriteTreat}</Typography>}
        <Typography sx={{ mt: 1 }}>
          If I'm lost, please call {ownerName}
          {phone && ` on ${phone}`}.
        </Typography>
        <PetsIcon sx={{ fontSize: '2rem', mt: 1, color: brown, rotate: '330deg' }} />
      </Box>
    </>
  )
}

export default PetTag
