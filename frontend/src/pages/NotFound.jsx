import { Link as RouterLink } from 'react-router'
import { Link, Typography } from '@mui/material'
import Page from '../components/Page.jsx'

const NotFound = () => (
  <Page title="Page not found">
    <Typography>
      The page you are looking for does not exist.{' '}
      <Link component={RouterLink} to="/">Go to the home page</Link>.
    </Typography>
  </Page>
)

export default NotFound
