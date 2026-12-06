import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import PrinciplePage from './pages/PrinciplePage.jsx'
import NotFound from './pages/NotFound.jsx'
import principles from './failures/index.js'

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      {principles.map((principle) => (
        <Route
          key={principle.path}
          path={principle.path}
          element={<PrinciplePage principle={principle} />}
        />
      ))}
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
)

export default App
