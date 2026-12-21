function Cv() {
  return (
    <section className="grid grid-cols-[1.1fr_.9fr] gap-[8vw] border-t border-(--line) px-[3vw] py-28 max-md:block max-md:px-0 max-md:py-19.5" id="cv">
      <div>
        <p className="mb-8 font-['DM_Mono'] text-[11px] uppercase tracking-[.03em] text-(--muted)">A closer look / CV</p>
        <h2 className="m-0 max-w-175 text-[clamp(46px,6vw,82px)] leading-[.95] font-medium tracking-[-.06em] max-md:mb-11.25">Experience, skills, and the work behind it.</h2>
      </div>
      <div className="max-w-90 self-end">
        <p className="text-base leading-normal text-(--muted)">
          I build thoughtful full-stack products with the MERN stack, from clear interfaces
          to reliable backend systems.
        </p>
        <div className="flex flex-wrap items-center gap-7">
          <a
            className="mt-7.5 inline-flex gap-7 border-b border-(--ink) pb-2.5 font-['DM_Mono'] text-[11px] no-underline uppercase"
            href="/Ronit%20Khadka%20CV.pdf"
            rel="noreferrer"
            target="_blank"
          >
            View CV <span className="text-[17px] leading-[9px] text-(--coral)">↗</span>
          </a>
          <a
            className="mt-7.5 border-b border-(--line) pb-2.5 font-['DM_Mono'] text-[11px] no-underline uppercase"
            download="Ronit-Khadka-CV.pdf"
            href="/Ronit%20Khadka%20CV.pdf"
          >
            Download PDF
          </a>
        </div>
      </div>
    </section>
  )
}

export default Cv
