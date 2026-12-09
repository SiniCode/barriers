import { Box, Stack, Typography } from '@mui/material'

// Oldest message first, as the conversation should be read.
const messages = [
  { id: 1, sender: 'Alex', text: 'Did you water my plant while I was away?' },
  { id: 2, sender: 'Sam', text: 'Yes, every day!' },
  { id: 3, sender: 'Alex', text: 'It’s plastic' },
  { id: 4, sender: 'Sam', text: 'Well, it looked thirsty' },
]

// Both versions render the same list markup and look the same. The failing version stores
// the messages newest first and flips them visually with column-reverse, a common trick to
// keep a chat scrolled to the bottom. Screen readers and copy-paste follow the DOM, so they
// get the conversation backwards. The fixed version keeps the DOM in reading order.
const ChatExample = ({ reversed }) => {
  const shown = reversed ? [...messages].reverse() : messages

  return (
    <Stack
      component="ol"
      role="list"
      spacing={1}
      direction={reversed ? 'column-reverse' : 'column'}
      sx={{ listStyle: 'none', m: 0, p: 0 }}
    >
      {shown.map(({ id, sender, text }) => {
        const isSam = sender === 'Sam'
        return (
          <Box
            component="li"
            key={id}
            sx={{
              alignSelf: isSam ? 'flex-end' : 'flex-start',
              maxWidth: '80%',
              px: 1.5,
              py: 1,
              borderRadius: 2,
              bgcolor: isSam ? '#E2D6EF' : 'grey.200',
              // Keeps the bubble outline visible in forced colors mode
              border: '1px solid transparent',
            }}
          >
            <Typography variant="body2" component="span" sx={{ display: 'block', fontWeight: 700 }}>
              {sender}:
            </Typography>
            <Typography component="span">{text}</Typography>
          </Box>
        )
      })}
    </Stack>
  )
}

export default ChatExample
