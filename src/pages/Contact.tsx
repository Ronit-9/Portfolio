import { type FormEvent, useEffect, useRef, useState } from 'react'

function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [copyStatus, setCopyStatus] = useState<'copied' | 'error' | null>(null)
  const copyTimer = useRef<number | null>(null)

  useEffect(() => () => {
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
  }, [])

  const handleEmailCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable')
      await navigator.clipboard.writeText('ronitkhadka4@gmail.com')
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }

    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => {
      setCopyStatus(null)
      copyTimer.current = null
    }, 2000)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '')
    const email = String(formData.get('email') || '')
    const message = String(formData.get('message') || '')
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim()

    if (!accessKey) {
      const subject = encodeURIComponent(`Project inquiry from ${name}`)
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
      window.location.href = `mailto:ronitkhadka4@gmail.com?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_key: accessKey, name, email, message }),
      })
      const result = await response.json()

      if (!response.ok || !result.success) throw new Error('Submission failed')

      setStatus('success')
      event.currentTarget.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="mb-8 bg-(--ink) px-[3vw] pb-7 pt-21 text-(--paper) max-md:mb-4 max-md:px-4.5 max-md:pb-6 max-md:pt-16" id="contact">
      <p className="mb-8 font-['DM_Mono'] text-[11px] uppercase tracking-[.03em] text-[#aaa79e]">Have a MERN project in mind?</p>
      <div className="grid grid-cols-[1.15fr_.85fr] gap-[7vw] max-md:block">
        <div className="contact-intro">
          <h2 className="m-0 max-w-180 text-[clamp(52px,7vw,96px)] leading-[.95] font-medium tracking-[-.06em] max-md:text-[clamp(46px,13vw,68px)]">Let&apos;s make it <em className="font-['Playfair_Display'] font-medium">real.</em></h2>
          <div className="mt-9.5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              aria-label="Copy email address"
              className="inline-flex max-w-full cursor-pointer items-center gap-7.5 border-0 border-b border-[#77746c] bg-transparent p-0 pb-2.75 font-['DM_Mono'] text-[13px] text-inherit max-md:gap-3.5 max-md:text-[clamp(10px,2.8vw,13px)]"
              onClick={handleEmailCopy}
              type="button"
            >
              ronitkhadka4@gmail.com <span aria-hidden="true" className="text-lg text-(--acid)">↗</span>
            </button>
            <a className="font-['DM_Mono'] text-[10px] uppercase text-[#aaa79e] underline underline-offset-4" href="mailto:ronitkhadka4@gmail.com">Open mail app</a>
            {copyStatus && (
              <span className="font-['DM_Mono'] text-[10px] uppercase text-(--acid)" role={copyStatus === 'error' ? 'alert' : 'status'}>
                {copyStatus === 'copied' ? 'Copied ✓' : 'Copy failed'}
              </span>
            )}
          </div>
          <div className="mt-11.5 grid max-w-97.5 gap-3 border-t border-[#44443f] pt-4.5 max-md:mt-9 max-md:gap-4">
            <p className="m-0 flex justify-between font-['DM_Mono'] text-[11px] uppercase leading-normal text-[#aaa79e] max-md:flex-wrap max-md:gap-x-4.5"><strong className="font-normal text-(--paper)">Connect</strong> Based in Kathmandu · Open to remote</p>
          </div>
        </div>
        <form className="self-end grid gap-1.75 pb-1.25 max-md:mt-12 max-md:min-w-0" onSubmit={handleSubmit}>
          <label className="mt-3.25 font-['DM_Mono'] text-[10px] uppercase text-[#aaa79e]" htmlFor="name">Your name</label>
          <input className="w-full border-0 border-b border-[#595a52] bg-transparent px-0 pb-3 pt-2.25 font-['DM_Sans'] text-base leading-[1.4] text-(--paper) outline-none focus:border-(--acid) max-md:min-w-0" id="name" name="name" placeholder="Jane Smith" required type="text" />
          <label className="mt-3.25 font-['DM_Mono'] text-[10px] uppercase text-[#aaa79e]" htmlFor="email">Email address</label>
          <input className="w-full border-0 border-b border-[#595a52] bg-transparent px-0 pb-3 pt-2.25 font-['DM_Sans'] text-base leading-[1.4] text-(--paper) outline-none focus:border-(--acid) max-md:min-w-0" id="email" name="email" placeholder="jane@company.com" required type="email" />
          <label className="mt-3.25 font-['DM_Mono'] text-[10px] uppercase text-[#aaa79e]" htmlFor="message">Tell me a little about it</label>
          <textarea className="w-full resize-y border-0 border-b border-[#595a52] bg-transparent px-0 pb-3 pt-2.25 font-['DM_Sans'] text-base leading-[1.4] text-(--paper) outline-none focus:border-(--acid) max-md:min-w-0" id="message" name="message" placeholder="What are you working on?" required rows={4} />
          <button
            className="mt-5.25 flex items-center justify-between bg-(--acid) px-4 py-3.75 font-['DM_Mono'] text-[11px] font-medium uppercase text-[#1c1c1a] disabled:cursor-not-allowed disabled:opacity-60 max-md:mt-4.5 max-md:w-full"
            disabled={status === 'sending'}
            type="submit"
          >
            {status === 'sending' ? 'Sending…' : 'Send inquiry'}
            <span aria-hidden="true">↗</span>
          </button>
          {status === 'success' && (
            <p className="mt-3 font-['DM_Mono'] text-[11px] uppercase text-(--acid)" role="status">
              Thanks! I&apos;ll reply soon.
            </p>
          )}
          {status === 'error' && (
            <p className="mt-3 font-['DM_Mono'] text-[11px] uppercase text-[#ff846c]" role="alert">
              Couldn&apos;t send your message. Please try again.
            </p>
          )}
        </form>
      </div>
      <div className="mt-21.5 flex items-center justify-between border-t border-[#44443f] pt-4.5 font-['DM_Mono'] text-[11px] uppercase text-[#aaa79e] max-md:mt-17 max-md:flex-col max-md:items-start max-md:gap-5.5">
        <p>© Ronit Khadka</p>
        <div className="flex gap-6.25"><a className="no-underline" href="https://www.linkedin.com/in/ronit-khadka-465562350" target="_blank" rel="noreferrer">LinkedIn</a><a className="no-underline" href="https://github.com/Ronit-9" target="_blank" rel="noreferrer">GitHub</a></div>
      </div>
    </section>
  )
}

export default Contact