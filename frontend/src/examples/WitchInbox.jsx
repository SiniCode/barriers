import { useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  Box,
  Button,
  ButtonBase,
  FormControlLabel,
  Switch,
  TextField,
  Typography,
} from '@mui/material'
import { visuallyHidden } from '@mui/utils'
import StarIcon from '@mui/icons-material/Star'

const initialMessages = [
  { id: 1, sender: 'Coven Committee', subject: 'Full moon meeting: please bring a snack' },
  { id: 2, sender: 'Broom Safety Office', subject: 'Your broom is overdue for inspection' },
  { id: 3, sender: 'Cauldron Makers', subject: 'Recall notice: do not stir anticlockwise' },
  { id: 4, sender: 'Wand Repair Shop', subject: 'Your wands are ready for collection' },
  { id: 5, sender: 'The Swamp Gazette', subject: 'Ten toads you will not believe are real' },
  { id: 6, sender: 'Your cat', subject: 'I knocked the green potion off the shelf' },
].map((message) => ({ ...message, folder: 'inbox', starred: false }))

const matches = ({ sender, subject }, query) =>
  `${sender} ${subject}`.toLowerCase().includes(query.trim().toLowerCase())

const countIn = (messages, folder) => messages.filter((item) => item.folder === folder).length

// An inbox with single-letter shortcuts, as in many email apps. The buttons and the
// shortcuts act on the current message. In both versions the shortcuts work wherever focus
// is in the inbox, except in the search field. The fixed version has a switch that turns
// them off.
const WitchInbox = ({ canTurnOff }) => {
  const [messages, setMessages] = useState(initialMessages)
  const [currentId, setCurrentId] = useState(1)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [shortcutsOn, setShortcutsOn] = useState(true)
  const listLabelId = useId()
  const listRef = useRef(null)
  const currentRef = useRef(null)
  const restoreRef = useRef(null)

  const shown = messages.filter((item) => item.folder === 'inbox' && matches(item, query))
  // A search can hide the current message. The first result is then the current one.
  const index = Math.max(0, shown.findIndex((item) => item.id === currentId))
  const current = shown[index]

  const updateCurrent = (changes) => {
    setMessages(messages.map((item) => (item.id === current.id ? { ...item, ...changes } : item)))
  }

  // When focus is in the list, it moves to the new current message and screen readers read
  // that message. The status then leaves it out, so that it is not read twice.
  const moveTo = (newIndex, focusInList) => {
    if (newIndex < 0) {
      setStatus('This is the first message.')
    } else if (newIndex >= shown.length) {
      setStatus('This is the last message.')
    } else {
      setCurrentId(shown[newIndex].id)
      setStatus(focusInList ? '' : `Current message: ${shown[newIndex].subject}.`)
    }
  }

  const putInFolder = (folder, focusInList) => {
    updateCurrent({ folder })
    const following = shown[index + 1] ?? shown[index - 1]
    const done = `${folder === 'archive' ? 'Archived' : 'Deleted'}: ${current.subject}.`
    if (following) setCurrentId(following.id)
    setStatus(
      following && !focusInList ? `${done} Current message: ${following.subject}.` : done,
    )
  }

  const toggleStar = () => {
    updateCurrent({ starred: !current.starred })
    setStatus(`${current.starred ? 'Star removed' : 'Starred'}: ${current.subject}.`)
  }

  const actions = [
    { key: 'p', label: 'Previous', run: (focusInList) => moveTo(index - 1, focusInList) },
    { key: 'n', label: 'Next', run: (focusInList) => moveTo(index + 1, focusInList) },
    { key: 's', label: current?.starred ? 'Remove star' : 'Star', run: toggleStar },
    { key: 'a', label: 'Archive', run: (focusInList) => putInFolder('archive', focusInList) },
    { key: 'd', label: 'Delete', run: (focusInList) => putInFolder('trash', focusInList) },
  ]

  // The buttons are never disabled, because a disabled button would lose keyboard focus
  const runAction = (action) => {
    if (!current) {
      setStatus('There is no message to act on.')
      return
    }
    const focusInList = listRef.current.contains(document.activeElement)
    // flushSync updates the page at once, so that focus can move to the new current message
    flushSync(() => action.run(focusInList))
    // Focus in the list is always on the current message, so the two cannot be confused.
    // With no messages left it goes to Restore.
    if (focusInList) (currentRef.current ?? restoreRef.current).focus()
  }

  // The message is selected before it gets focus. Otherwise screen readers would read it as
  // "not selected", because the browser moves focus already when the mouse button goes down.
  const handleMessageClick = (event, id) => {
    flushSync(() => {
      setCurrentId(id)
      setStatus('')
    })
    // No focus ring after a mouse click. The detail is 0 when a key or a screen reader clicks.
    currentRef.current.focus(event.detail > 0 ? { focusVisible: false } : undefined)
  }

  // The usual keys of a list box. They are not character keys, so they always work.
  const handleListKeyDown = (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return
    const targets = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: shown.length - 1 }
    if (!(event.key in targets)) return
    event.preventDefault()
    runAction({ run: (focusInList) => moveTo(targets[event.key], focusInList) })
  }

  // Real apps usually listen on the whole document. Here the listener is on the example, so
  // the shortcuts do not affect the rest of the page. The container has tabIndex -1, so that
  // the shortcuts also work after a click on text or empty space in the inbox.
  const handleKeyDown = (event) => {
    if (!shortcutsOn || event.ctrlKey || event.altKey || event.metaKey) return
    if (event.target.type === 'search') return
    const action = actions.find(({ key }) => key === event.key.toLowerCase())
    if (action) runAction(action)
  }

  const handleSearch = (event) => {
    const newQuery = event.target.value
    const found = messages.filter((item) => item.folder === 'inbox' && matches(item, newQuery))
    setQuery(newQuery)
    setStatus(`Messages shown: ${found.length}.`)
  }

  const restore = () => {
    setMessages(initialMessages)
    setCurrentId(1)
    setQuery('')
    setStatus('All messages are back in the inbox.')
  }

  return (
    // No focus ring: the container is not a control, and the Tab key never stops on it
    <Box tabIndex={-1} onKeyDown={handleKeyDown} sx={{ outline: 'none' }}>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
        The witch's inbox
      </Typography>
      <Typography sx={{ mb: 1 }}>
        Choose the current message by clicking it, or with the Up and Down arrow keys in the
        Messages list.
      </Typography>
      <Typography sx={{ mb: 1 }}>
        Keyboard shortcuts for the current message: P previous, N next, S star, A archive, D
        delete.
      </Typography>
      {canTurnOff && (
        <FormControlLabel
          control={
            <Switch
              checked={shortcutsOn}
              onChange={(event) => setShortcutsOn(event.target.checked)}
            />
          }
          label="Single-key shortcuts"
        />
      )}

      <Box sx={{ maxWidth: '36rem' }}>
        <TextField
          label="Search messages"
          type="search"
          size="small"
          fullWidth
          autoComplete="off"
          value={query}
          onChange={handleSearch}
          sx={{ mt: 1, mb: 2 }}
        />

        <Box
          role="group"
          // Read once when focus enters the group, so the button names can stay short
          aria-label={`Actions for the current message${current ? `: ${current.subject}` : ''}`}
          sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}
        >
          {actions.map((action) => (
            <Button
              key={action.key}
              variant="outlined"
              size="small"
              aria-keyshortcuts={shortcutsOn ? action.key.toUpperCase() : undefined}
              onClick={() => runAction(action)}
            >
              {action.label}
            </Button>
          ))}
        </Box>

        <Typography id={listLabelId} sx={{ color: 'text.secondary', mb: 0.5 }}>
          Messages
        </Typography>
        {shown.length > 0 ? (
          // A list box is one tab stop: only the current message has tabIndex 0
          <Box
            role="listbox"
            aria-labelledby={listLabelId}
            ref={listRef}
            onKeyDown={handleListKeyDown}
            sx={{ borderTop: '1px solid', borderTopColor: 'grey.600' }}
          >
            {shown.map((item) => {
              const isCurrent = item.id === current.id
              return (
                <Box
                  key={item.id}
                  sx={{
                    borderBottom: '1px solid',
                    borderBottomColor: 'grey.600',
                    // No transparent border on the other messages: it would become visible in
                    // forced colors mode. The padding keeps the text aligned instead.
                    ...(isCurrent
                      ? {
                          borderLeft: '6px solid',
                          borderLeftColor: 'primary.main',
                          bgcolor: 'primary.lavender',
                        }
                      : { pl: '6px' }),
                  }}
                >
                  <ButtonBase
                    component="div"
                    role="option"
                    aria-selected={isCurrent}
                    tabIndex={isCurrent ? 0 : -1}
                    ref={isCurrent ? currentRef : undefined}
                    // Stops the browser from moving focus before the click selects the message
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={(event) => handleMessageClick(event, item.id)}
                    sx={{
                      display: 'block',
                      width: '100%',
                      p: 1,
                      textAlign: 'left',
                      // Inside the button, so the ring does not overlap the next message or
                      // merge with the border of the current one
                      '&.Mui-focusVisible': { outlineOffset: '-5px' },
                      '@media (hover: hover)': { '&:hover': { bgcolor: 'primary.lavenderHover' } },
                    }}
                  >
                    <Typography component="span" variant="body2" sx={{ display: 'block' }}>
                      From {item.sender}
                      {/* A pause in speech, so that the sender does not run into the subject */}
                      <Box component="span" sx={visuallyHidden}>
                        ,
                      </Box>
                    </Typography>{' '}
                    <Typography component="span" sx={{ display: 'block', fontWeight: 700 }}>
                      {item.subject}
                      {item.starred && (
                        <StarIcon
                          titleAccess="Starred"
                          fontSize="small"
                          color="primary"
                          sx={{ ml: 0.5, verticalAlign: 'text-bottom' }}
                        />
                      )}
                    </Typography>
                  </ButtonBase>
                </Box>
              )
            })}
          </Box>
        ) : (
          <Typography>No messages to show.</Typography>
        )}

        <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>
          Inbox: {countIn(messages, 'inbox')}. Archived: {countIn(messages, 'archive')}. Deleted:{' '}
          {countIn(messages, 'trash')}.
        </Typography>
        <Typography aria-live="polite" aria-atomic="true" sx={{ mb: 2, minHeight: '1.5em', color: 'primary.main' }}>
          {status}
        </Typography>
        <Button ref={restoreRef} variant="outlined" onClick={restore}>
          Restore all messages
        </Button>
      </Box>
    </Box>
  )
}

export default WitchInbox
