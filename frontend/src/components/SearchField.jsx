import { useRef } from 'react'
import { IconButton, InputAdornment, TextField } from '@mui/material'
import ClearIcon from '@mui/icons-material/Clear'

// A search field for the examples, with a clear button that works with the keyboard. The
// browser's own clear button cannot be reached with it, so that one is hidden. The button
// keeps its space while hidden, so the field does not change width.
// onChange gets the new value, not an event.
// It is shown inside example boxes, not in the site's shell: a change here affects the
// examples that use it.
const SearchField = ({ value, onChange, sx, ...props }) => {
  const inputRef = useRef(null)

  // Focus goes back to the field, because the button hides once the field is empty
  const clear = () => {
    onChange('')
    inputRef.current.focus()
  }

  return (
    <TextField
      {...props}
      type="search"
      size="small"
      autoComplete="off"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      inputRef={inputRef}
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label="Clear search"
                size="small"
                edge="end"
                onClick={clear}
                sx={{ visibility: value ? 'visible' : 'hidden' }}
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
      sx={{ '& input::-webkit-search-cancel-button': { display: 'none' }, ...sx }}
    />
  )
}

export default SearchField
