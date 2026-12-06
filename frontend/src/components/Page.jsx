import { useEffect } from 'react'
import { Typography } from '@mui/material'

// Every page sets a descriptive document title (2.4.2) and renders one <h1>.
// The <h1> is focusable so Layout can move focus to it after navigation.
const Page = ({ title, heading = title, children }) => {
  useEffect(() => {
    document.title = `${title} | Barriers`
  }, [title])

  return (
    <>
      <Typography
        id="page-title"
        variant="h4"
        component="h1"
        tabIndex={-1}
        gutterBottom
        sx={{ '&:focus': { outline: 'none' } }}
      >
        {heading}
      </Typography>
      {children}
    </>
  )
}

export default Page
