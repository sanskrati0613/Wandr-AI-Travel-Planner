import { useState, useRef } from 'react'
import Head from 'next/head'
import styles from '../styles/Home.module.css'

const INTERESTS = [
  { val: 'adventure', label: 'Adventure' },
  { val: 'food', label: 'Food & Cuisine' },
  { val: 'culture', label: 'Culture & Heritage' },
  { val: 'nature', label: 'Nature & Wildlife' },
  { val: 'nightlife', label: 'Nightlife' },
  { val: 'shopping', label: 'Shopping' },
  { val: 'wellness', label: 'Wellness & Spa' },
  { val: 'photography', label: 'Photography' },
  { val: 'history', label: 'History' },
  { val: 'beaches', label: 'Beaches' },
]

export default function Home() {
  const [form, setForm] = useState({
    destination: '',
    days: '',
    budget: '',
    style: '',
    travelers: 'solo',
    special: '',
  })
  const [interests, setInterests] = useState([])
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const resultRef = useRef(null)

  const toggleInterest = (val) => {
    setInterests(prev =>
      prev.includes(val) ? prev.filter(i => i !== val) : [...prev, val]
    )
  }

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

const generatePlan = async () => {
  if (!form.destination || !form.days || !form.budget || !form.style) {
    setError('Please fill in Destination, Days, Budget, and Travel Style.')
    return
  }

  if (loading) return // ✅ prevent multiple clicks

  setError('')
  setResult('')
  setLoading(true)

  setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)

  try {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        interests: interests.join(', ') || 'general sightseeing',
      }),
    })

    const data = await res.json()

    if (!res.ok) {
      throw new Error(data.error || 'Failed to generate plan')
    }

    // ✅ FIX: directly set result
    setResult(data.result)

  } catch (err) {
    console.error(err)
    setError('Something went wrong. Please try again.')
  } finally {
    setLoading(false)
  }
}

  const styleLabel = { budget: 'Budget', medium: 'Mid-range', luxury: 'Luxury' }
  const travelersLabel = { solo: 'Solo', couple: 'Couple', family: 'Family', group: 'Group' }

  return (
    <>
      <Head>
        <title>Wandr — AI Travel Planner</title>
        <meta name="description" content="Generate personalized travel itineraries with AI. Just tell us where you want to go." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.heroBadge}>AI-Powered</div>
          <h1 className={styles.heroTitle}>
            Plan your next<br /><em>adventure</em> with AI
          </h1>
          <p className={styles.heroSub}>
            Tell us where you want to go — we'll craft a personalized day-by-day itinerary in seconds.
          </p>
        </section>

        {/* FORM */}
        <div className={styles.formWrap}>
          <div className={styles.formCard}>
            <div className={styles.formGrid}>

              <div className={`${styles.field} ${styles.full}`}>
                <label>Destination</label>
                <input
                  name="destination"
                  value={form.destination}
                  onChange={handleChange}
                  placeholder="e.g. Goa, Bali, Paris, Rajasthan..."
                />
              </div>

              <div className={styles.field}>
                <label>Number of Days</label>
                <input
                  name="days"
                  type="number"
                  min="1"
                  max="30"
                  value={form.days}
                  onChange={handleChange}
                  placeholder="e.g. 5"
                />
              </div>

              <div className={styles.field}>
                <label>Total Budget</label>
                <input
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  placeholder="e.g. ₹30,000 or $500"
                />
              </div>

              <div className={styles.field}>
                <label>Travel Style</label>
                <select name="style" value={form.style} onChange={handleChange}>
                  <option value="">Select style...</option>
                  <option value="budget">Budget — Backpacker</option>
                  <option value="medium">Mid-range — Comfortable</option>
                  <option value="luxury">Luxury — Premium</option>
                </select>
              </div>

              <div className={styles.field}>
                <label>Travelers</label>
                <select name="travelers" value={form.travelers} onChange={handleChange}>
                  <option value="solo">Solo</option>
                  <option value="couple">Couple</option>
                  <option value="family">Family</option>
                  <option value="group">Group of Friends</option>
                </select>
              </div>

              <div className={`${styles.field} ${styles.full}`}>
                <label>Interests (pick all that apply)</label>
                <div className={styles.chips}>
                  {INTERESTS.map(i => (
                    <button
                      key={i.val}
                      className={`${styles.chip} ${interests.includes(i.val) ? styles.chipActive : ''}`}
                      onClick={() => toggleInterest(i.val)}
                      type="button"
                    >
                      {i.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`${styles.field} ${styles.full}`}>
                <label>Special Requests (optional)</label>
                <textarea
                  name="special"
                  value={form.special}
                  onChange={handleChange}
                  placeholder="e.g. vegetarian food only, travelling with young kids, need wheelchair access..."
                />
              </div>
            </div>

            {error && <p className={styles.error}>{error}</p>}

            <button
              className={styles.btnGenerate}
              onClick={generatePlan}
              disabled={loading}
            >
              <StarIcon />
              {loading ? 'Crafting your itinerary...' : 'Generate My Travel Plan'}
            </button>
          </div>
        </div>

        {/* RESULT */}
        {(loading || result) && (
          <div className={styles.resultWrap} ref={resultRef}>
            {loading && !result && (
              <div className={styles.loadingBar}>
                <div className={styles.loadingBarInner} />
              </div>
            )}

            <div className={styles.resultHeader}>
              <ClockIcon />
              <h2 className={styles.resultTitle}>
                {form.destination} — {form.days} Day{form.days > 1 ? 's' : ''}
              </h2>
              {form.style && (
                <span className={styles.resultTag}>
                  {styleLabel[form.style]} · {travelersLabel[form.travelers]}
                </span>
              )}
            </div>

            <div className={styles.resultBody}>
              {result}
              {loading && <span className={styles.cursor} />}
            </div>

            {!loading && result && (
              <button
                className={styles.btnCopy}
                onClick={() => navigator.clipboard.writeText(result)}
              >
                Copy Plan
              </button>
            )}
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        Wandr &mdash; Powered by Claude AI &nbsp;·&nbsp; Every plan is unique to you
      </footer>
    </>
  )
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2">
      <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
    </svg>
  )
}
