import { useEffect, useState } from 'react'
import LoginPage from './pages/loginPage'
import PrivacyPolicyPage from './pages/privacyPolicyPage'
import TermsAndConditionsPage from './pages/termsAndConditionsPage'

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return clean.toLowerCase()
}

function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (path) => {
    const target = normalizePath(path)
    if (target !== route) {
      window.history.pushState({}, '', target)
      setRoute(target)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  if (route === '/privacy-policy') {
    return <PrivacyPolicyPage activeRoute={route} onNavigate={navigate} />
  }

  if (route === '/terms-and-conditions') {
    return <TermsAndConditionsPage activeRoute={route} onNavigate={navigate} />
  }

  return <LoginPage onNavigate={navigate} />
}

export default App
