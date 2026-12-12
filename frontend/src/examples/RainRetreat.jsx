import { useEffect, useId, useRef, useState } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import PauseIcon from '@mui/icons-material/Pause'
import WaterDropIcon from '@mui/icons-material/WaterDropOutlined'

// Safety: the rain fades in slowly and stops by itself. Anything over 3 seconds fails 1.4.2.
const maxSeconds = 60
const volume = 0.3
const fadeSeconds = 4

const ink = '#1B2A38'
const mist = '#E8F1F8'

// Rain made with the Web Audio API, so no audio files are needed: a loop of white noise,
// filtered to a soft hiss, plus short random bursts of noise for single drops.
// Must be called from a click handler, because browsers block audio that starts without
// a user gesture. Returns a function that fades the rain out and frees the audio context.
const startRain = () => {
  const context = new AudioContext()
  const now = context.currentTime

  const noise = context.createBuffer(1, context.sampleRate * 2, context.sampleRate)
  const samples = noise.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1

  const master = context.createGain()
  master.gain.setValueAtTime(0, now)
  master.gain.linearRampToValueAtTime(volume, now + fadeSeconds)
  master.connect(context.destination)

  const hiss = context.createBufferSource()
  hiss.buffer = noise
  hiss.loop = true
  const highpass = context.createBiquadFilter()
  highpass.type = 'highpass'
  highpass.frequency.value = 400
  const lowpass = context.createBiquadFilter()
  lowpass.type = 'lowpass'
  lowpass.frequency.value = 1500
  hiss.connect(highpass).connect(lowpass).connect(master)
  hiss.start()

  const drop = () => {
    const start = context.currentTime + Math.random() * 0.05
    const source = context.createBufferSource()
    source.buffer = noise
    const filter = context.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 1500 + Math.random() * 3500
    filter.Q.value = 6
    const gain = context.createGain()
    gain.gain.setValueAtTime(0.4 + Math.random() * 0.6, start)
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.04)
    source.connect(filter).connect(gain).connect(master)
    source.start(start, Math.random() * 1.9, 0.05)
  }
  const drops = setInterval(() => {
    if (Math.random() < 0.8) drop()
  }, 50)

  return () => {
    clearInterval(drops)
    const end = context.currentTime
    master.gain.cancelScheduledValues(end)
    master.gain.setValueAtTime(master.gain.value, end)
    master.gain.linearRampToValueAtTime(0, end + 0.3)
    setTimeout(() => context.close(), 400)
  }
}

// A made-up relaxation website, opened in a dialog as if the user had just arrived there.
// The failing version starts the rain as soon as the dialog opens and has no control to
// pause, stop or turn it down. The fixed version starts with the rain off and has a
// Play/Pause button as its first control. In both versions the rain stops after maxSeconds,
// when the dialog is closed (button, Escape or backdrop), and when the example unmounts.
// The dialog is portaled to the end of body, outside the example box, so the failing
// version marks the dialog itself with data-failure.
const RainRetreat = ({ autoplay }) => {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const stopRef = useRef(null)
  const timerRef = useRef(null)
  const titleId = useId()

  const stopRain = () => {
    clearTimeout(timerRef.current)
    stopRef.current?.()
    stopRef.current = null
    setPlaying(false)
  }

  const playRain = () => {
    if (stopRef.current) return
    stopRef.current = startRain()
    timerRef.current = setTimeout(stopRain, maxSeconds * 1000)
    setPlaying(true)
  }

  useEffect(() => {
    const timer = timerRef
    const stop = stopRef
    return () => {
      clearTimeout(timer.current)
      stop.current?.()
    }
  }, [])

  const openPage = () => {
    setOpen(true)
    // Started here and not in an effect, so the browser counts it as a user gesture
    if (autoplay) playRain()
  }

  const closePage = () => {
    stopRain()
    setOpen(false)
  }

  return (
    <>
      <Typography sx={{ mb: 2 }}>
        Press Open the page to open a relaxation website in a dialog, as if you had just arrived
        there. In this example the sound stops by itself after {maxSeconds} seconds.
      </Typography>
      <Button variant="contained" onClick={openPage}>
        Open the page
      </Button>

      <Dialog
        open={open}
        onClose={closePage}
        aria-labelledby={titleId}
        fullWidth
        maxWidth="sm"
        data-failure={autoplay ? '1.4.2' : undefined}
        slotProps={{
          paper: {
            sx: {
              bgcolor: mist,
              color: ink,
              // Keeps the dialog visible in forced colors, where the background and the
              // shadow are dropped
              border: 1,
              borderColor: ink,
            },
          },
        }}
      >
        <DialogTitle id={titleId} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <WaterDropIcon aria-hidden="true" />
          Raindrop Retreat
        </DialogTitle>
        <DialogContent>
          {!autoplay && (
            <Button
              variant="contained"
              startIcon={playing ? <PauseIcon /> : <PlayArrowIcon />}
              onClick={playing ? stopRain : playRain}
              sx={{ mt: 1, mb: 2 }}
            >
              {playing ? 'Pause rain sounds' : 'Play rain sounds'}
            </Button>
          )}
          <Typography sx={{ mb: 1 }}>
            Close your eyes and let the gentle rain wash your worries away.
          </Typography>
          <Typography>
            Breathe in slowly while you count to four, hold your breath for four, and breathe out
            for six. Repeat until you feel calm.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={closePage}>Close the page</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default RainRetreat
