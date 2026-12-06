import { Typography } from '@mui/material'
import Page from '../components/Page.jsx'
import FailureDemo from '../components/FailureDemo.jsx'

const PrinciplePage = ({ principle }) => (
  <Page title={principle.name}>
    <Typography sx={{ mb: 4 }}>{principle.intro}</Typography>
    {principle.failures.map((failure) => (
      <FailureDemo key={failure.id} failure={failure} />
    ))}
  </Page>
)

export default PrinciplePage
