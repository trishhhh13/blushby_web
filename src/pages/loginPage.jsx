import { useEffect, useState } from 'react'
import { AppleIcon, EyeIcon, GoogleIcon } from '../components/icons/authIcons'
import { deleteCurrentUser, fetchCurrentUser, loginUser, signupUser } from '../lib/api'
import '../styles/loginPage.css'

const TOKEN_STORAGE_KEY = 'blushby_access_token'

function getStoredToken() {
  return (
    localStorage.getItem(TOKEN_STORAGE_KEY) ||
    sessionStorage.getItem(TOKEN_STORAGE_KEY) ||
    ''
  )
}

function saveToken(token, remember) {
  localStorage.removeItem(TOKEN_STORAGE_KEY)
  sessionStorage.removeItem(TOKEN_STORAGE_KEY)
  if (!token) return
  if (remember) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token)
  } else {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token)
  }
}

export default function LoginPage({ onNavigate }) {
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [fullName, setFullName] = useState('')
  const [gender, setGender] = useState('girl')
  const [age, setAge] = useState('22')
  const [country, setCountry] = useState('')
  const [preferredGender, setPreferredGender] = useState('any')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const token = getStoredToken()
    if (!token) return

    let cancelled = false
    fetchCurrentUser(token)
      .then((user) => {
        if (!cancelled) setCurrentUser(user)
      })
      .catch(() => {
        if (!cancelled) saveToken('', true)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFeedback(null)

    const trimmedEmail = email.trim()
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFeedback({ type: 'error', message: 'Please enter a valid email address.' })
      return
    }

    if (isSignUp && password.length < 8) {
      setFeedback({ type: 'error', message: 'Password must be at least 8 characters.' })
      return
    }

    if (!isSignUp && password.length < 1) {
      setFeedback({ type: 'error', message: 'Please enter your password.' })
      return
    }

    if (isSignUp && username.trim().length < 3) {
      setFeedback({ type: 'error', message: 'Username must be at least 3 characters.' })
      return
    }

    setIsSubmitting(true)
    try {
      if (isSignUp) {
        const data = await signupUser({
          email: trimmedEmail,
          password,
          username: username.trim(),
          full_name: fullName.trim() || null,
          gender,
          age: Number(age),
          country: country.trim() || null,
          preferred_gender: preferredGender,
        })

        if (data.access_token) {
          saveToken(data.access_token, rememberMe)
          setCurrentUser(data.user)
          setFeedback({
            type: 'success',
            message: `Account created for ${data.user?.email || trimmedEmail}!`,
          })
        } else if (data.email_confirmation_required) {
          setIsSignUp(false)
          setFeedback({
            type: 'success',
            message: 'Account created! Please confirm your email, then sign in.',
          })
        }
      } else {
        const data = await loginUser({
          email: trimmedEmail,
          password,
        })

        saveToken(data.access_token, rememberMe)
        if (data.user) {
          setCurrentUser(data.user)
          setFeedback({
            type: 'success',
            message: `Welcome back, ${data.user.full_name || data.user.username}!`,
          })
        } else {
          setFeedback({
            type: 'success',
            message: 'Signed in! Complete your profile onboarding to continue.',
          })
        }
      }
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : 'Something went wrong.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSignOut = () => {
    saveToken('', true)
    setCurrentUser(null)
    setFeedback({ type: 'success', message: 'Signed out.' })
  }

  const handleDeleteAccount = async () => {
    const token = getStoredToken()
    if (!token) return
    if (!window.confirm('Are you sure you want to permanently delete your account?')) {
      return
    }

    setIsSubmitting(true)
    setFeedback(null)
    try {
      await deleteCurrentUser(token)
      saveToken('', true)
      setCurrentUser(null)
      setFeedback({ type: 'success', message: 'Your account has been deleted.' })
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : 'Failed to delete account.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSocialClick = (provider) => {
    setFeedback({
      type: 'success',
      message: `${provider} sign-in clicked. Connect your auth provider to complete login.`,
    })
  }

  return (
    <main className="login-page">
      <div className="login-orb login-orb--left" aria-hidden="true" />
      <div className="login-orb login-orb--right" aria-hidden="true" />

      <section className="login-card" aria-labelledby="login-heading">
        <header className="login-header">
          <div className="login-logo-wrap">
            <img src="/icon.png" alt="Blushby logo" className="login-logo" />
          </div>
          <h1 id="login-heading" className="login-title">
            {isSignUp ? 'Create your account' : 'Welcome to Blushby'}
          </h1>
          <p className="login-subtitle">
            {isSignUp
              ? 'Join Blushby and get started in seconds.'
              : 'Sign in to continue to your workspace.'}
          </p>
        </header>

        {feedback && (
          <div
            role={feedback.type === 'error' ? 'alert' : 'status'}
            className={`login-alert login-alert--${feedback.type}`}
          >
            {feedback.message}
          </div>
        )}

        {currentUser ? (
          <div className="login-form">
            <div className="login-alert login-alert--success">
              <strong>{currentUser.full_name || currentUser.username}</strong> (@{currentUser.username})
              <br />
              {currentUser.email} · {currentUser.gender}, {currentUser.age}
              {currentUser.country ? ` · ${currentUser.country}` : ''}
            </div>
            <button type="button" className="login-submit" onClick={handleSignOut} disabled={isSubmitting}>
              Sign out
            </button>
            <button
              type="button"
              className="login-social-btn"
              onClick={handleDeleteAccount}
              disabled={isSubmitting}
              style={{ color: '#991b1b', borderColor: '#fecaca' }}
            >
              {isSubmitting ? 'Deleting...' : 'Delete account'}
            </button>
          </div>
        ) : (
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="login-field">
            <label htmlFor="email" className="login-label">
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="login-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="login-field">
            <label htmlFor="password" className="login-label">
              Password
            </label>
            <div className="login-input-wrap">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                placeholder="••••••••"
                className="login-input login-input--password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="login-eye-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <EyeIcon visible={showPassword} />
              </button>
            </div>
          </div>

          {isSignUp && (
            <>
              <div className="login-field">
                <label htmlFor="username" className="login-label">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  placeholder="your_username"
                  className="login-input"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="login-field">
                <label htmlFor="full-name" className="login-label">
                  Full name (optional)
                </label>
                <input
                  id="full-name"
                  type="text"
                  placeholder="Your name"
                  className="login-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="login-row">
                <div className="login-field" style={{ flex: 1 }}>
                  <label htmlFor="gender" className="login-label">
                    Gender
                  </label>
                  <select
                    id="gender"
                    className="login-input"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                  >
                    <option value="girl">Girl</option>
                    <option value="boy">Boy</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="login-field" style={{ flex: 1 }}>
                  <label htmlFor="age" className="login-label">
                    Age
                  </label>
                  <input
                    id="age"
                    type="number"
                    min="13"
                    max="120"
                    className="login-input"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>
              </div>

              <div className="login-row">
                <div className="login-field" style={{ flex: 1 }}>
                  <label htmlFor="country" className="login-label">
                    Country (optional)
                  </label>
                  <input
                    id="country"
                    type="text"
                    placeholder="India"
                    className="login-input"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                </div>

                <div className="login-field" style={{ flex: 1 }}>
                  <label htmlFor="preferred-gender" className="login-label">
                    Looking for
                  </label>
                  <select
                    id="preferred-gender"
                    className="login-input"
                    value={preferredGender}
                    onChange={(e) => setPreferredGender(e.target.value)}
                  >
                    <option value="any">Any</option>
                    <option value="boy">Boy</option>
                    <option value="girl">Girl</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {!isSignUp && (
            <div className="login-row">
              <label className="login-checkbox">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                className="login-link-btn"
                onClick={() =>
                  setFeedback({
                    type: 'success',
                    message: 'Password reset link flow can be wired to your backend here.',
                  })
                }
              >
                Forgot password?
              </button>
            </div>
          )}

          <button type="submit" className="login-submit" disabled={isSubmitting}>
            {isSubmitting
              ? 'Please wait...'
              : isSignUp
                ? 'Create account'
                : 'Sign in'}
          </button>
        </form>
        )}

        <div className="login-divider">
          <span>or continue with</span>
        </div>

        <div className="login-socials">
          <button
            type="button"
            className="login-social-btn"
            onClick={() => handleSocialClick('Google')}
          >
            <GoogleIcon />
            <span>Google</span>
          </button>
          <button
            type="button"
            className="login-social-btn"
            onClick={() => handleSocialClick('Apple')}
          >
            <AppleIcon />
            <span>Apple</span>
          </button>
        </div>

        <p className="login-footer">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            className="login-link-btn"
            onClick={() => {
              setIsSignUp((prev) => !prev)
              setFeedback(null)
            }}
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </button>
        </p>

        <p className="login-legal">
          By continuing, you agree to our{' '}
          <a
            href="/terms-and-conditions"
            className="login-link-btn"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault()
                onNavigate('/terms-and-conditions')
              }
            }}
          >
            Terms &amp; Conditions
          </a>{' '}
          and{' '}
          <a
            href="/privacy-policy"
            className="login-link-btn"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault()
                onNavigate('/privacy-policy')
              }
            }}
          >
            Privacy Policy
          </a>
          .
        </p>
      </section>
    </main>
  )
}
