function About() {
  return (
    <section className="bg-(--about-background) border-t border-(--line) px-[3vw] py-28 mb-[clamp(56px,8vw,112px)] max-md:clear-both max-md:px-0 max-md:py-19.5" id="about">
      <p className="mb-8 font-['DM_Mono'] text-[11px] uppercase tracking-[.03em] text-(--muted)">About me</p>
      <h2 className="m-0 max-w-195 text-[clamp(47px,6vw,82px)] leading-[.95] font-medium tracking-[-.06em] max-md:mb-11.25 max-md:text-[clamp(42px,11vw,64px)]">Building practical products from <em className="font-['Playfair_Display'] font-medium">Kathmandu.</em></h2>
      <p className="mt-8 max-w-150 text-base leading-[1.6]">
        I&apos;m a MERN stack developer based in Kathmandu, Nepal, open to remote work and focused on building secure, useful, and thoughtfully designed full-stack applications.
      </p>
      <a className="mt-7.5 inline-flex gap-7 border-b border-(--ink) pb-2.5 font-['DM_Mono'] text-[11px] no-underline uppercase" href="#cv">More about me <span className="text-[17px] leading-[9px] text-(--coral)">↘</span></a>
    </section>
  )
}

export default About