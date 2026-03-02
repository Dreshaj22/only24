import { Link, Routes, Route, useNavigate, useParams, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    const id = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    })
    return () => cancelAnimationFrame(id)
  }, [pathname])
  return null
}

function Home() {
  return (
    <>
      {/* Hero — large headline, mechanism line, single primary CTA, in-store promo visual */}
      <section className="relative pt-12 pb-12 md:pt-16 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-violet-500/10 pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                Stop asking for reviews.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                  Start getting stories.
                </span>
              </h1>
              <p className="mt-4 text-lg text-slate-300 max-w-xl leading-snug">
                Put a QR in your store. Customers post a Story. They get <span className="text-amber-400 font-semibold">10% off.</span>
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
                <Link
                  to="/create-qr"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-6 py-3.5 text-base font-medium text-white hover:bg-indigo-400 transition-colors shadow-lg shadow-indigo-500/25"
                >
                  Create Your QR Code
                </Link>
                <Link
                  to="/s/cmp_demo_bagels"
                  className="inline-flex items-center justify-center text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Try a Demo Scan →
                </Link>
              </div>
              <p className="mt-3 text-sm text-slate-500">Setup in 2 minutes • No app • Cancel anytime</p>
              <div className="mt-8 flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">★★★★★</div>
                  <span className="text-sm font-medium text-white">4.8</span>
                </div>
                <span className="text-slate-500">·</span>
                <span className="text-sm text-slate-400">Trusted by businesses worldwide</span>
              </div>
            </div>
            <div className="relative mt-10 lg:mt-0">
              {/* Soft glow behind card for contrast */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden>
                <div className="w-[90%] h-[80%] max-w-lg rounded-3xl bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,rgba(99,102,241,0.18),rgba(139,92,246,0.08),transparent)] blur-2xl" />
              </div>
              <div className="relative rounded-2xl border border-white/10 bg-slate-900/60 p-3 sm:p-4 shadow-[0_24px_80px_rgba(15,23,42,0.9)] overflow-hidden max-w-md mx-auto">
                <img
                  src="/only24qrcodeimage.png"
                  alt="QR in store → customer scans → posts Instagram Story → gets reward"
                  className="w-full rounded-2xl object-cover"
                />
                <p className="mt-3 text-center text-xs text-slate-500">
                  QR → scan → Story → <span className="text-amber-400 font-medium">reward</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transition into How it works — subtle cue */}
      <div className="relative mx-auto max-w-6xl px-6">
        <a href="#how-it-works" className="block w-full py-6 text-center">
          <span className="text-sm text-slate-500 hover:text-slate-400 transition-colors">How it works</span>
          <span className="mx-2 text-slate-600">↓</span>
        </a>
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden />
      </div>

      {/* How it works — right underneath hero, one landing page */}
      <section id="how-it-works" className="pt-4 pb-16 md:pt-6 md:pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white">How Only24 Works</h2>
            <p className="mt-4 text-slate-400">
              Turn every customer into a storyteller. Three steps. No apps. No sign-ups.
            </p>
          </div>
          <div className="mt-10 md:mt-14 grid md:grid-cols-3 gap-6 md:gap-8">
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 hover:border-indigo-500/30 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 text-xl font-bold">1</div>
              <h3 className="mt-6 text-xl font-semibold text-white">Scan the QR Code</h3>
              <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                Customers scan at checkout or in-store. No app downloads, no account creation.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 hover:border-indigo-500/30 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400 text-xl font-bold">2</div>
              <h3 className="mt-6 text-xl font-semibold text-white">Post an Instagram Story</h3>
              <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                Customers share a real Story showing your business, product, or experience.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 hover:border-amber-500/20 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 text-xl font-bold">3</div>
              <h3 className="mt-6 text-xl font-semibold text-white">Get <span className="text-amber-400">Rewarded</span> Instantly</h3>
              <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                Once posted, they unlock an instant <span className="text-amber-400 font-medium">reward</span> — <span className="text-amber-400/90">discount</span>, free item, or loyalty perk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted by strip */}
      <section className="border-y border-white/10 py-8">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm text-slate-500 mb-6">Trusted by companies around the world</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-slate-500 text-sm font-medium">
            <span>Businesses</span>
            <span>Retail</span>
            <span>Restaurants</span>
            <span>Events</span>
            <span>Brands</span>
          </div>
        </div>
      </section>

      {/* Features — 2-column section */}
      <section id="features" className="py-24 md:py-32 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Real customers. Authentic content.</h2>
              <p className="mt-4 text-slate-400 leading-relaxed">
                Instagram Stories feel natural and trusted. Only24 turns offline customers into online exposure — no friction, no apps.
              </p>
              <ul className="mt-8 space-y-4">
                <li className="flex items-center gap-3">
                  <span className="flex h-10 w-10 rounded-lg bg-indigo-500/20 items-center justify-center text-indigo-400">✓</span>
                  <span className="text-white font-medium">Real-time insights from every Story</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-10 w-10 rounded-lg bg-indigo-500/20 items-center justify-center text-indigo-400">✓</span>
                  <span className="text-white font-medium">Simple, mobile-first experience</span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8">
              <div className="rounded-xl bg-slate-800/50 p-6 text-slate-400 text-sm">
                Scan → Story → Reward. No apps. No sign-ups. Just real content from real customers.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-24 md:py-32 border-t border-white/10">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to turn customers into storytellers?</h2>
          <p className="mt-4 text-slate-400">
            Get your Only24 QR code in minutes. No credit card required.
          </p>
          <div className="mt-8">
            <Link
              to="/create-qr"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-8 py-4 text-base font-medium text-white hover:bg-indigo-400 transition-colors shadow-lg shadow-indigo-500/25"
            >
              Create Your QR Code
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function CreateQRPage() {
  const [preview, setPreview] = useState(null)
  const [logoFile, setLogoFile] = useState(null)
  const [fileName, setFileName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [templateLoading, setTemplateLoading] = useState(false)
  const [templateError, setTemplateError] = useState('')
  const [templateImageUrl, setTemplateImageUrl] = useState(null)
  const [templateReady, setTemplateReady] = useState(false)
  const navigate = useNavigate()

  function openBackgroundPicker() {
    document.getElementById('background-upload-input')?.click()
  }

  function handleBackgroundChange(e) {
    const file = e.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    setTemplateImageUrl(url)
    setTemplateReady(true)
    setTemplateError('')
    setTemplateLoading(false)
  }

  function handleFiles(files) {
    const file = files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    setFileName(file.name)
    setLogoFile(file)
    const url = URL.createObjectURL(file)
    setPreview(url)
    setTemplateReady(false)
    setTemplateImageUrl(null)
  }

  function onInputChange(e) {
    handleFiles(e.target.files)
  }

  function onDrop(e) {
    e.preventDefault()
    handleFiles(e.dataTransfer.files)
  }

  function onDragOver(e) {
    e.preventDefault()
  }

  async function handleGenerateTemplate() {
    const hasLogo = !!logoFile || !!preview
    const hasDescription = description.trim().length > 0
    if (!hasLogo && !hasDescription) {
      setError('Add a logo or a short business description to generate a template.')
      return
    }
    setError('')
    setTemplateError('')
    setTemplateImageUrl(null)
    setTemplateReady(false)
    setTemplateLoading(true)
    try {
      const formData = new FormData()
      if (logoFile) formData.append('logo', logoFile)
      formData.append('description', description.trim())
      const apiBase = import.meta.env.VITE_API_URL || ''
      const res = await fetch(`${apiBase}/api/generate-template`, {
        method: 'POST',
        body: formData,
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || `Request failed: ${res.status}`)
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      setTemplateImageUrl(url)
      setTemplateReady(true)
    } catch (err) {
      setTemplateError(err.message || 'Failed to generate template.')
    } finally {
      setTemplateLoading(false)
    }
  }

  function handleDownloadTemplate() {
    if (!templateImageUrl) return
    const a = document.createElement('a')
    a.href = templateImageUrl
    a.download = 'only24-story-template.png'
    a.click()
  }

  function onCreateClick() {
    const hasLogo = !!preview
    const hasDescription = description.trim().length > 0

    if (!hasLogo && !hasDescription) {
      setError('Add a logo or a short business description to continue.')
      return
    }

    setError('')
    navigate('/pricing')
  }

  return (
    <section className="pt-12 md:pt-16 pb-20 md:pb-24">
      <div className="mx-auto max-w-5xl px-6 flex flex-col lg:flex-row gap-10 lg:gap-16">
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Create your Only24 QR Code</h1>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Upload your logo and generate a branded QR code for customers to scan.
          </p>
          <div
            className="mt-8 rounded-2xl border border-dashed border-white/20 bg-slate-900/40 p-6 flex flex-col items-center justify-center text-center cursor-pointer"
            onDrop={onDrop}
            onDragOver={onDragOver}
            onClick={() => document.getElementById('logo-upload-input')?.click()}
          >
            <input
              id="logo-upload-input"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onInputChange}
            />
            <p className="text-sm font-medium text-white">Drag &amp; drop your logo here</p>
            <p className="mt-2 text-xs text-slate-400">or click to browse image files</p>
            {fileName && (
              <p className="mt-4 text-xs text-slate-500 truncate max-w-full">Selected: {fileName}</p>
            )}
            {preview && (
              <div className="mt-6 w-32 h-32 rounded-xl border border-white/10 overflow-hidden bg-slate-800">
                <img src={preview} alt="Logo preview" className="w-full h-full object-contain" />
              </div>
            )}
          </div>
          {/* Business description textarea */}
          <div className="mt-8">
            <label htmlFor="business-description" className="block text-sm font-medium text-white">
              Describe your business
            </label>
            <p className="mt-1 text-xs text-slate-400">
              This helps us personalize Instagram Story templates and captions for your customers.
            </p>
            <div className="mt-3 rounded-2xl border border-white/15 bg-slate-900/40 p-3">
              <textarea
                id="business-description"
                rows={4}
                maxLength={200}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value.slice(0, 200))
                  setTemplateReady(false)
                  setTemplateImageUrl(null)
                }}
                placeholder="Example: A neighborhood deli known for fresh sandwiches and friendly service."
                className="w-full resize-none border-0 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-0"
              />
              <div className="mt-2 flex justify-end text-[11px] text-slate-500">
                <span>{description.length} / 200</span>
              </div>
            </div>
          </div>
          {error && (
            <p className="mt-4 text-sm text-amber-400">
              {error}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={handleGenerateTemplate}
              disabled={(!preview && !logoFile) && description.trim().length === 0}
              className={`inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-medium shadow-sm transition-colors ${
                ((!preview && !logoFile) && description.trim().length === 0) || templateLoading
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-violet-500 text-white hover:bg-violet-400'
              }`}
            >
              {templateLoading ? (
                <>
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent mr-2" aria-hidden />
                  Generating…
                </>
              ) : (
                'Generate post-ready template'
              )}
            </button>
            <button
              type="button"
              onClick={openBackgroundPicker}
              className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-medium shadow-sm transition-colors border border-white/15 text-white hover:bg-white/5"
            >
              Use your own photo
            </button>
            {templateReady && (
              <button
                type="button"
                onClick={onCreateClick}
                disabled={!preview && description.trim().length === 0}
                className={`inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-medium shadow-sm transition-colors ${
                  !preview && description.trim().length === 0
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                    : 'bg-indigo-500 text-white hover:bg-indigo-400'
                }`}
              >
                Create QR Code
              </button>
            )}
          </div>
          {templateError && (
            <p className="mt-4 text-sm text-amber-400">
              {templateError}
            </p>
          )}
          <input
            id="background-upload-input"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleBackgroundChange}
          />
          {templateImageUrl && (
            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900/50 p-6">
              <h2 className="text-lg font-semibold text-white">Your post-ready template</h2>
              <p className="mt-1 text-sm text-slate-400">Download and use as an Instagram Story.</p>
              <div className="mt-4 max-w-sm rounded-xl border border-white/10 overflow-hidden bg-slate-800">
                <img
                  src={templateImageUrl}
                  alt="Generated Instagram Story template"
                  className="w-full aspect-[9/16] object-cover"
                />
              </div>
              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="mt-4 inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-400 transition-colors"
              >
                Download PNG
              </button>
            </div>
          )}
        </div>
        <div className="lg:w-96 shrink-0">
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 lg:p-8">
            <h2 className="text-lg font-semibold text-white">How it works</h2>
            <ol className="mt-6 space-y-5 text-sm text-slate-400">
              <li className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400 text-xs font-bold">1</span>
                <span>Upload your logo and add a short business description so we can personalize your Story template.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-500/20 text-violet-400 text-xs font-bold">2</span>
                <span>Generate a post-ready Instagram Story image, then create your QR code.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400 text-xs font-bold">3</span>
                <span>Print your QR, place it at checkout, and start turning customers into Instagram Stories.</span>
              </li>
            </ol>
            <p className="mt-6 pt-6 border-t border-white/10 text-xs text-slate-500">
              No credit card needed to create your code. You&apos;ll choose a plan when you&apos;re ready to activate and download.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function StoryClaimPage() {
  const { campaignId } = useParams()
  const [campaign, setCampaign] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!campaignId) {
      setError('Missing campaign.')
      setLoading(false)
      return
    }
    async function load() {
      try {
        setLoading(true)
        setError('')
        const apiBase = import.meta.env.VITE_API_URL || ''
        const res = await fetch(`${apiBase}/api/campaigns/${campaignId}`)
        if (!res.ok) {
          const data = await res.json().catch(() => ({}))
          throw new Error(data.error || `Failed to load campaign (${res.status}). Is the API running?`)
        }
        const data = await res.json()
        setCampaign(data)
      } catch (err) {
        setError(err.message || 'Something went wrong loading this campaign.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [campaignId])

  if (loading) {
    return (
      <div className="pb-20 md:pb-24">
        <div className="mx-auto max-w-md px-6 text-sm text-slate-400">Loading…</div>
      </div>
    )
  }

  if (error || !campaign) {
    return (
      <div className="pb-20 md:pb-24">
        <div className="mx-auto max-w-md px-6 text-sm text-amber-400">
          {error || 'This campaign could not be found.'}
        </div>
      </div>
    )
  }

  const { business } = campaign
  const shortCode = business?.shortCode
  const message = shortCode ? `ONLY24 ${shortCode}` : 'ONLY24'

  function handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(message).then(
          () => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
          },
          () => fallbackCopy()
        )
      } else {
        fallbackCopy()
      }
    } catch {
      fallbackCopy()
    }
  }
  function fallbackCopy() {
    const input = document.createElement('input')
    input.value = message
    input.setAttribute('readonly', '')
    input.style.position = 'absolute'
    input.style.left = '-9999px'
    document.body.appendChild(input)
    input.select()
    try {
      document.execCommand('copy')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
    document.body.removeChild(input)
  }

  return (
    <div className="pb-20 md:pb-24">
      <div className="mx-auto max-w-md px-6">
        <h1 className="text-2xl font-bold text-white">Get your reward</h1>
        <p className="mt-2 text-sm text-slate-400">
          Post your Story, then DM Only24 on Instagram to receive your discount code.
        </p>

        {campaign.storyImageUrl && (
          <div className="mt-6 rounded-2xl border border-white/10 overflow-hidden bg-slate-900/40">
            <img
              src={campaign.storyImageUrl}
              alt={business?.name || 'Story'}
              className="w-full object-cover"
            />
          </div>
        )}

        <div className="mt-6 space-y-2 text-sm text-slate-400">
          <p className="font-medium text-white">How to claim:</p>
          <p>1. Tap &quot;Copy message&quot; below.</p>
          <p>2. Tap &quot;DM Only24&quot; to open Instagram.</p>
          <p>3. Paste and send the message to get your code.</p>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-400 transition-colors"
          >
            {copied ? 'Copied!' : 'Copy message'}
          </button>

          <a
            href="https://ig.me/m/only24"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/5 transition-colors text-center"
          >
            DM Only24
          </a>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Message to send:{' '}
          <span className="font-mono text-slate-300 break-all">{message}</span>
        </p>
      </div>
    </div>
  )
}

function PricingPage() {
  return (
    <section id="pricing" className="pb-20 md:pb-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Choose a plan to activate your QR code</h1>
          <p className="mt-4 text-slate-400">
            An account is required to activate and download your Only24 QR code. No QR codes are usable without
            completing signup and payment.
          </p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
            <h2 className="text-lg font-semibold text-white">Starter</h2>
            <p className="mt-2 text-sm text-slate-400">
              For testing <span className="text-amber-400">Only24</span> in a single location.
            </p>
            <p className="mt-6 text-2xl font-bold text-white">$20 / mo</p>
            <ul className="mt-4 text-sm text-slate-400 space-y-2">
              <li>1 active QR code</li>
              <li>Basic analytics</li>
              <li>Email support</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-indigo-500/60 bg-slate-900 p-6 shadow-md">
            <h2 className="text-lg font-semibold text-white">Growth</h2>
            <p className="mt-2 text-sm text-slate-400">For growing brands with multiple locations.</p>
            <p className="mt-6 text-2xl font-bold text-white">$100 / mo</p>
            <ul className="mt-4 text-sm text-slate-400 space-y-2">
              <li>Up to 5 QR codes</li>
              <li>Advanced analytics</li>
              <li>Priority support</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
            <h2 className="text-lg font-semibold text-white">Enterprise</h2>
            <p className="mt-2 text-sm text-slate-400">For franchises and large teams.</p>
            <p className="mt-6 text-2xl font-bold text-white">Let&apos;s talk</p>
            <ul className="mt-4 text-sm text-slate-400 space-y-2">
              <li>Unlimited QR codes</li>
              <li>Custom integrations</li>
              <li>Dedicated success manager</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-white/20 px-6 py-3 text-sm font-medium text-white hover:bg-white/5 transition-colors"
          >
            Login
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-400 transition-colors"
          >
            Sign Up
          </button>
        </div>
      </div>
    </section>
  )
}

function Header() {
  const [logoError, setLogoError] = useState(false)
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-20 items-center justify-between px-6 py-3 md:min-h-28 md:py-4">
        <Link to="/" className="flex items-center shrink-0 text-lg font-semibold text-white">
          {logoError ? (
            'Only24'
          ) : (
            <img
              src="/Only24logo.png"
              alt="Only24"
              className="h-14 w-auto object-contain md:h-28 lg:h-32"
              onError={() => setLogoError(true)}
            />
          )}
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <a href="/#how-it-works" className="text-sm text-slate-400 hover:text-white transition-colors">
            How it works
          </a>
          <a href="/#features" className="text-sm text-slate-400 hover:text-white transition-colors">
            Features
          </a>
          <Link to="/pricing" className="text-sm text-slate-400 hover:text-white transition-colors">
            Pricing
          </Link>
        </nav>
        <Link
          to="/create-qr"
          className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-400 transition-colors"
        >
          Create Your QR Code
        </Link>
      </div>
    </header>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <ScrollToTop />
      <Header />
      <main className="pt-20 md:pt-28">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create-qr" element={<CreateQRPage />} />
          <Route path="/pricing" element={<PricingPage />} />
           <Route path="/s/:campaignId" element={<StoryClaimPage />} />
        </Routes>
      </main>

      <footer className="border-t border-white/10 py-8 mt-8">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-slate-500">
          © Only24. Instagram Stories from real customers.
        </div>
      </footer>
    </div>
  )
}

export default App
