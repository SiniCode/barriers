import { useEffect, useRef, useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'

// Safety: the trap releases the user after this time, counted from the first trapped Tab press.
const trapSeconds = 60

const indent = '  '
const cat = ['    /\\_/\\', '  =( o.o )=', '    )   (', '  (  ) (  )~~'].join('\n')
const scatteredCat = cat.replace(/^ +/gm, '')

const artStyle = { fontFamily: 'monospace', fontSize: '1rem', lineHeight: 1.4, whiteSpace: 'pre' }

// Spaces at the ends of lines and empty lines after the cat do not matter
const isFinished = (text) => text.replace(/ +$/gm, '').trimEnd() === cat

// Moves every line touched by the selection one step right, or left with outdent, and
// returns a message about it. setRangeText keeps the caret in place, which setting the
// whole value would not.
const moveLines = (textarea, outdent) => {
  const { value, selectionStart, selectionEnd } = textarea
  const firstLine = value.slice(0, selectionStart).split('\n').length - 1
  const lastLine = value.slice(0, selectionEnd).split('\n').length - 1

  let lineStart = value.slice(0, selectionStart).lastIndexOf('\n') + 1
  for (let line = firstLine; line <= lastLine; line++) {
    if (outdent) {
      const spaces = textarea.value.slice(lineStart).match(/^ {0,2}/)[0].length
      textarea.setRangeText('', lineStart, lineStart + spaces, 'preserve')
    } else {
      textarea.setRangeText(indent, lineStart, lineStart, 'preserve')
    }
    lineStart = textarea.value.indexOf('\n', lineStart) + 1
  }

  if (firstLine !== lastLine) {
    return `Lines ${firstLine + 1} to ${lastLine + 1} moved ${outdent ? 'left' : 'right'}.`
  }
  const spaces = textarea.value.split('\n')[firstLine].match(/^ */)[0].length
  return `Spaces at the start of line ${firstLine + 1}: ${spaces}.`
}

// A small text art editor where Tab and Shift+Tab indent lines, as in code editors.
// The failing version always captures both keys, so keyboard focus cannot leave.
// The fixed version captures them too, but Escape makes the next Tab or Shift+Tab move
// focus as usual, and the helper text tells the user about it.
const CatEditor = ({ trap }) => {
  const [text, setText] = useState(scatteredCat)
  const [message, setMessage] = useState('')
  // True when Tab should move focus instead of indenting
  const tabLeavesRef = useRef(false)
  const timerRef = useRef(null)

  useEffect(() => {
    const timer = timerRef
    return () => clearTimeout(timer.current)
  }, [])

  const updateText = (newText, newMessage) => {
    setText(newText)
    setMessage(isFinished(newText) ? 'The cat is back together. Purr!' : newMessage)
  }

  const releaseTrap = () => {
    tabLeavesRef.current = true
    setMessage(`${trapSeconds} seconds have passed. Tab and Shift+Tab now leave the editor.`)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Tab') {
      if (tabLeavesRef.current || event.ctrlKey || event.altKey || event.metaKey) return
      event.preventDefault()
      if (trap && !timerRef.current) {
        timerRef.current = setTimeout(releaseTrap, trapSeconds * 1000)
      }
      const moved = moveLines(event.target, event.shiftKey)
      updateText(event.target.value, moved)
    } else if (!trap && event.key === 'Escape') {
      tabLeavesRef.current = true
      setMessage('Press Tab or Shift+Tab to leave the editor.')
    } else if (!trap && event.key !== 'Shift') {
      // The user went on editing, so Tab indents again
      tabLeavesRef.current = false
    }
  }

  const handleBlur = (event) => {
    // Switching to another window or tab also fires blur, but the editor is still the
    // active element. The timer must go on then, or the user would have to start over.
    if (document.activeElement === event.target) return
    clearTimeout(timerRef.current)
    timerRef.current = null
    // The message about leaving is out of date now
    if (tabLeavesRef.current) setMessage('')
    tabLeavesRef.current = false
  }

  return (
    <>
      <Typography sx={{ mb: 1 }}>
        The wind has blown this text art cat against the left edge. Put it back together so that
        it looks like the goal. The number of spaces at the start of each line matters. Scatter the cat button resets the puzzle.
      </Typography>
      {trap && (
        <Typography sx={{ mb: 1 }}>
          <strong>This editor traps keyboard focus.</strong> The trap opens by itself {trapSeconds}{' '}
          seconds after you first press Tab or Shift+Tab in the editor.
        </Typography>
      )}

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, mt: 2 }}>
        <Box>
          <Typography variant="subtitle1" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Goal
          </Typography>
          {/* Read as characters, the cat would be a stream of punctuation without the leading
              spaces. The text alternative also gives the indentation, which sighted users see
              in the picture, so everyone can solve the puzzle. */}
          <Box
            component="pre"
            role="img"
            aria-label="Text art of a sitting cat with pointed ears, whiskers and a tail. Lines 2 and 4 start with two spaces, and lines 1 and 3 with twice as many."
            sx={{ ...artStyle, m: 0 }}
          >
            {cat}
          </Box>
        </Box>
        <Box
          sx={{
            flex: '1 1 14rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            columnGap: 2,
            rowGap: 1,
            mt: 2.5,
          }}
        >
          <Box sx={{ flex: '1 1 14rem', maxWidth: '24rem' }}>
            <TextField
              label="Your cat"
              multiline
              rows={5}
              fullWidth
              value={text}
              onChange={(event) => updateText(event.target.value, '')}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
              autoComplete="off"
              helperText={
                trap
                  ? 'Tab indents the line and Shift+Tab moves it back.'
                  : 'Tab indents the line and Shift+Tab moves it back. To leave the editor, press Escape and then Tab or Shift+Tab.'
              }
              slotProps={{
                htmlInput: { spellCheck: false, autoCapitalize: 'off', sx: artStyle },
              }}
            />
            {/* aria-live instead of role="status": Orca reads a status role as "status bar"
                without its text in browse mode. This is an ordinary paragraph that is also announced. */}
            <Typography aria-live="polite" aria-atomic="true" sx={{ mt: 1, minHeight: '1.5em' }}>
              {message}
            </Typography>
          </Box>
          <Button
            variant="outlined"
            onClick={() => updateText(scatteredCat, 'The wind has scattered the cat again.')}
            sx={{ mt: { xs: 0, md: 13 }}}
          >
            Scatter the cat
          </Button>
        </Box>
      </Box>
    </>
  )
}

export default CatEditor
