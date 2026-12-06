import { useState } from 'react'
import { Box } from '@mui/material'

// An iframe for examples that need a document of their own (e.g. whole-page criteria).
//
// - Not a tab stop: a frame with no focusable content would be a silent stop, because focus
//   lands on the framed document and the frame's title is not announced. Screen reader users
//   still reach the frame and hear its title with their reading keys.
// - Fits its content height, so it never needs scrolling, which would otherwise require the
//   frame to be keyboard focusable. The height follows zoom and text resizing.
//
// If an example ever needs focusable content inside the frame, revisit tabIndex and add a
// visible focus indicator for the frame.
const ExampleFrame = ({ title, srcDoc, sx }) => {
  const [height, setHeight] = useState(null)

  const handleLoad = (event) => {
    const frameWindow = event.currentTarget.contentWindow
    if (!frameWindow) return

    const root = frameWindow.document.documentElement
    const updateHeight = () => setHeight(Math.ceil(root.getBoundingClientRect().height))
    new frameWindow.ResizeObserver(updateHeight).observe(root)
  }

  return (
    <Box
      component="iframe"
      title={title}
      srcDoc={srcDoc}
      tabIndex={-1}
      onLoad={handleLoad}
      sx={{
        display: 'block',
        boxSizing: 'content-box',
        width: 'calc(100% - 2px)',
        height: height ? `${height}px` : '10rem',
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        ...sx,
      }}
    />
  )
}

export default ExampleFrame
