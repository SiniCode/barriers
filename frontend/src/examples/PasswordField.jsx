import { useState } from 'react'
import { IconButton, InputAdornment, TextField } from '@mui/material'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'

// The field is read-only with a fixed sample value, so nobody types a real
// password into it and browsers do not autofill it. There is no <form>, so
// password managers have nothing to offer to save.
const PasswordField = ({ withLabel }) => {
  const [show, setShow] = useState(false)

  return (
    <TextField
      label="Password"
      type={show ? 'text' : 'password'}
      value="peek-a-boo!"
      helperText="Sample value, cannot be modified."
      sx={{ maxWidth: 360 }}
      fullWidth
      slotProps={{
        input: {
          readOnly: true,
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                edge="end"
                aria-label={withLabel ? (show ? 'Hide password' : 'Show password') : undefined}
                onClick={() => setShow((value) => !value)}
              >
                {show ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  )
}

export default PasswordField
