import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ProgramsPage } from './pages/ProgramsPage'
import { GetInvolvedPage } from './pages/GetInvolvedPage'
import { ComingSoonPage } from './pages/ComingSoonPage'
import { ContactPage } from './pages/ContactPage'
import { YouthPortalPage } from './pages/YouthPortalPage'
import { PoliciesPage } from './pages/PoliciesPage'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/our-programs" element={<ProgramsPage />} />
            <Route path="/get-involved" element={<GetInvolvedPage />} />
            <Route
              path="/donate"
              element={
                <ComingSoonPage
                  title="Donate Online"
                  path="/donate"
                  description="Online Stripe donations are currently being finalized and will be live shortly."
                />
              }
            />
            <Route
              path="/careers"
              element={
                <ComingSoonPage
                  title="Careers"
                  path="/careers"
                  description="Our Careers & Openings portal is currently being finalized and will be live shortly."
                />
              }
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/youth-portal" element={<YouthPortalPage />} />
            <Route path="/privacy-policy" element={<PoliciesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}
