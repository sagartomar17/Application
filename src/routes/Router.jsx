import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from '../components/Layout'
import Home from '../pages/Home'
import About from '../pages/About'
import AppPage1 from '../pages/AppPage1'
import AppPage2 from '../pages/AppPage2'
import AppPage3 from '../pages/AppPage3'
import AppPage4 from '../pages/AppPage4'
import AppPage5 from '../pages/AppPage5'
import AppPage6 from '../pages/AppPage6'
import AppPage7 from '../pages/AppPage7'
import AppPage8 from '../pages/AppPage8'
import AppPage9 from '../pages/AppPage9'
import AppPage10 from '../pages/AppPage10'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Shared Header + Footer (Layout) wraps every page below */}
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="app-1" element={<AppPage1 />} />
          <Route path="app-2" element={<AppPage2 />} />
          <Route path="app-3" element={<AppPage3 />} />
          <Route path="app-4" element={<AppPage4 />} />
          <Route path="app-5" element={<AppPage5 />} />
          <Route path="app-6" element={<AppPage6 />} />
          <Route path="app-7" element={<AppPage7 />} />
          <Route path="app-8" element={<AppPage8 />} />
          <Route path="app-9" element={<AppPage9 />} />
          <Route path="app-10" element={<AppPage10 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
