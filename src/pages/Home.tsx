import { Fragment, type PointerEvent, useRef } from 'react'
import profileImage from '../assets/WMCW4374.JPG'

function Home() {
  const portraitStageRef = useRef<HTMLDivElement>(null)
  const headlineWords = ['I', 'aim', 'to', 'create', 'secure', 'and', 'scalable']

  const handlePortraitMove = (event: PointerEvent<HTMLDivElement>) => {
    const portraitStage = portraitStageRef.current
    if (
      !portraitStage
      || event.pointerType === 'touch'
      || !window.matchMedia('(pointer: fine)').matches
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    const bounds = portraitStage.getBoundingClientRect()
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5
    portraitStage.style.transform = `perspective(700px) rotateX(${vertical * -8}deg) rotateY(${horizontal * 8}deg)`
  }

  const resetPortrait = () => {
    if (portraitStageRef.current) portraitStageRef.current.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg)'
  }

  return (
    <section className="grid min-h-160 grid-cols-[1.05fr_.95fr] px-[3vw] pb-26.25 pt-31 max-md:block max-md:min-h-0 max-md:px-0 max-md:pb-16 max-md:pt-21.25" id="home">
      <div className="hero-copy max-w-182.5">
        <p className="mb-8 font-['DM_Mono'] text-[11px] uppercase tracking-[.03em] text-(--muted) max-md:mb-7">MERN stack developer</p>
        <h1 className="mb-9.5 text-[clamp(52px,6.5vw,96px)] leading-[.95] font-medium tracking-[-.06em] max-md:mb-7 max-md:text-[clamp(38px,11.5vw,52px)]" aria-label="I aim to create secure and scalable projects.">
          <span aria-hidden="true">
            {headlineWords.map((word, wordIndex) => (
              <Fragment key={word}>
                <span className="hero-word inline-block whitespace-nowrap">
                  {Array.from(word).map((letter, letterIndex) => (
                    <span className="hero-letter inline-block" key={`${word}-${letterIndex}`}>{letter}</span>
                  ))}
                </span>
                {wordIndex < headlineWords.length - 1 ? ' ' : null}
              </Fragment>
            ))}
            {' '}
            <em className="hero-word inline-block whitespace-nowrap font-['Playfair_Display'] font-medium">
              {Array.from('projects.').map((letter, letterIndex) => (
                <span className="hero-letter inline-block" key={`projects-${letterIndex}`}>{letter}</span>
              ))}
            </em>
          </span>
        </h1>
        <p className="max-w-87.5 text-[17px] leading-normal text-(--muted)">
          I&apos;m Ronit Khadka, a MERN stack developer building clear, useful, and quietly memorable
          full-stack web experiences for the people and teams I believe in.
        </p>
        <a
          className="mt-10.75 inline-flex gap-7 border-b border-(--ink) pb-2.5 font-['DM_Mono'] text-[11px] no-underline uppercase"
          href="#work"
        >
          See selected work <span className="text-[17px] leading-[9px] text-(--coral)">↘</span>
        </a>
      </div>
      <div
        className="relative h-100 w-100 justify-self-end self-center -top-13 transition-transform duration-350 perspective-[700px] max-md:top-0 max-md:mx-auto max-md:mt-9.5 max-md:h-73 max-md:w-[min(100%,292px)]"
        onPointerEnter={handlePortraitMove}
        onPointerLeave={resetPortrait}
        onPointerMove={handlePortraitMove}
        ref={portraitStageRef}
      >
        <div className="portrait-wave animate-portrait-liquid absolute left-1/2 top-1/2 h-95.5 w-95.5 -translate-x-1/2 -translate-y-1/2 rounded-[48%_52%_44%_56%/52%_45%_55%_48%] bg-(--wave-blue) pointer-events-none max-md:h-69.5 max-md:w-69.5" aria-hidden="true">
        </div>
        <div
          aria-label="Ronit Khadka profile photo"
          className="absolute left-1/2 top-1/2 z-[1] h-81.25 w-81.25 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cover bg-center max-md:h-59.5 max-md:w-59.5"
          role="img"
          style={{ backgroundImage: `url(${profileImage})` }}
        />
      </div>
    </section>
  )
}

export default Home