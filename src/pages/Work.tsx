import { type PointerEvent } from 'react';
import hospitalImage from '../assets/Hospital.png';
import sociallyImage from '../assets/Socially.png';
import handicraftsImage from '../assets/handicraft.png';
import crmImage from '../assets/crm.png';
import { gsap } from '../utils/gsapHelper'

const projects = [
  {
    number: '01',
    title: 'Hospital Management System',
    type: 'MERN application / Healthcare',
    description:
      'A full-stack healthcare platform designed to simplify hospital operations through patient management, appointment booking, medical records, prescriptions, and an admin dashboard.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Redux Toolkit', 'RTK Query'],
    image: hospitalImage,
    link: 'https://hospital-one-lemon.vercel.app/',
    codeLink: 'https://github.com/Ronit-9/Hospital',
    highlights: [
      'Role-based auth for admin, doctor, and patient roles with JWT',
      'Appointment booking flow',
      'RTK Query caching',
    ],
  },
  {
    number: '02',
    title: 'Socially',
    type: 'MERN application / Social Networking',
    description:
      'A full-stack social networking application that allows users to share photos, like and comment on posts, follow other users, and manage their personal profiles.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Redux Toolkit', 'RTK Query'],
    image: sociallyImage,
    link: 'https://frontend-socially.vercel.app/',
    codeLink: 'https://github.com/Ronit-9/Frontend-Socially',
    highlights: [
      'Image uploads',
      'Follow, like, and comment system',
      'Protected routes',
    ],
  },
  {
    number: '03',
    title: 'Handicrafts in Nepal',
    type: 'Frontend only / E-commerce',
    description:
      'A storefront for browsing handcrafted Nepali textiles, pashmina shawls, and handmade gifts.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'E-commerce UI'],
    image: handicraftsImage,
    previewColor: 'bg-[#f1e7d8] text-[#53392c]',
    previewLabel: 'Handcrafted in Nepal',
    link: 'https://handicraftsinaustralia.com/Products',
    codeLink: null,
    highlights: [
      'Product browsing for textiles and pashmina',
      'Handcrafted product catalog',
      'Responsive storefront presentation',
    ],
  },
  {
    number: '04',
    title: 'CRM & Inventory',
    type: 'Frontend only / CRM & Inventory',
    description:
      'A frontend experience presenting inventory tracking, order workflows, and business analytics in one interface.',
    tags: ['React', 'Vite', 'CRM UI', 'Inventory UI'],
    image: crmImage,
    previewColor: 'bg-[#dce8e7] text-[#263e3c]',
    previewLabel: 'Inventory management',
    link: 'https://crm-multitenancy.mindriserstech.com/',
    codeLink: null,
    highlights: [
      'Inventory tracking product interface',
      'Purchase, sales, and reporting feature sections',
      'Responsive CRM landing page',
    ],
  },
];
function Work() {
  const handleProjectMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (
      event.pointerType === 'touch'
      || !window.matchMedia('(pointer: fine)').matches
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    const bounds = event.currentTarget.getBoundingClientRect()
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.transform = `perspective(700px) rotateX(${vertical * -8}deg) rotateY(${horizontal * 8}deg)`
  }

  const handleProjectEnter = (event: PointerEvent<HTMLAnchorElement>) => {
    handleProjectMove(event)
    if (
      event.pointerType === 'touch'
      || !window.matchMedia('(pointer: fine)').matches
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    const image = event.currentTarget.querySelector<HTMLImageElement>('.project-preview-image')
    if (!image) return

    const scrollDistance = event.currentTarget.clientHeight - image.clientHeight
    gsap.killTweensOf(image)
    gsap.to(image, {
      duration: 4,
      ease: 'none',
      overwrite: 'auto',
      y: scrollDistance,
    })
  }

  const resetProject = (event: PointerEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg)'
    const image = event.currentTarget.querySelector<HTMLImageElement>('.project-preview-image')
    if (image) {
      gsap.to(image, {
        duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
        y: 0,
      })
    }
  }

  return (
    <section className="work-section overflow-clip border-t border-(--line) px-[3vw] py-[clamp(4.5rem,8vw,7rem)] max-lg:px-0" id="work">
      <div className="mb-[clamp(2.75rem,6vw,4.375rem)] flex items-end justify-between gap-8 max-md:block">
        <p className="m-0 mb-8 font-['DM_Mono'] text-[11px] uppercase tracking-[.03em] text-(--muted) max-md:mb-6.25">Selected work / 04</p>
        <h2 className="m-0 max-w-145 text-[clamp(2.625rem,6vw,5.5rem)] leading-[.95] font-medium tracking-[-.06em] max-md:text-[clamp(2.625rem,11vw,3.625rem)]">Full stack I have made <span aria-hidden="true" className="work-heading-arrow animate-work-arrow-drift inline-block font-['DM_Sans'] text-[.55em] align-top text-(--coral)">↗</span></h2>
      </div>
      <div className="grid gap-[clamp(2.75rem,6vw,4.5rem)]">
        {projects.map((project) => (
          <article className="project-card grid min-w-0 grid-cols-1 gap-y-6 border-t border-(--line) pt-5.5 lg:grid-cols-[minmax(0,44%)_minmax(0,1fr)] lg:gap-y-0" key={project.number}>
            <a
              className="project-art relative block h-[clamp(220px,38vw,350px)] min-w-0 overflow-hidden rounded-4.5 perspective-[700px] transition-transform duration-350 lg:h-87.5"
              href={project.link || undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} project`}

              onPointerEnter={handleProjectEnter}
              onPointerLeave={resetProject}
              onPointerMove={handleProjectMove}
            >
              {project.image ? (
                <img alt={`${project.title} project preview`} className="project-preview-image block h-[114%] w-full origin-top object-cover" loading="lazy" src={project.image} />
              ) : (
                <div aria-hidden="true" className={`flex h-full flex-col justify-between p-7 transition-transform duration-500 hover:scale-[1.03] max-md:p-5 ${project.previewColor}`}>
                  <span className="font-['DM_Mono'] text-[10px] uppercase tracking-[.08em]">{project.previewLabel}</span>
                  <div className="max-w-90">
                    <span className="mb-3 block font-['DM_Mono'] text-[11px] opacity-70">Frontend project / {project.number}</span>
                    <span className="block text-[clamp(34px,4vw,58px)] leading-[.95] font-medium tracking-[-.06em]">{project.title}</span>
                  </div>
                  <span className="self-end font-['DM_Mono'] text-[11px] uppercase">View project ↗</span>
                </div>
              )}
              <span className="project-number absolute left-5 top-5 font-['DM_Mono'] text-xs">{project.number}</span>
            </a>
            <div className="flex min-w-0 flex-col justify-between pt-0 lg:pl-[4vw] lg:pt-0.75">
              <div>
                <p className="mb-6 font-['DM_Mono'] text-[11px] uppercase tracking-[.03em] text-(--muted) max-md:mb-4.5 max-md:leading-normal">{project.type}</p>
                <h3 className="mb-4.5 break-words text-[clamp(1.75rem,3vw,2.4375rem)] leading-[1.08] font-medium tracking-[-.06em]">{project.title}</h3>
                <p className="max-w-[42rem] text-[15px] leading-[1.6] text-(--muted)">{project.description}</p>
                {/* TODO: Verify these technical highlights against the final implementation. */}
                <p className="mb-2 mt-5 font-['DM_Mono'] text-[10px] uppercase tracking-[.03em] text-(--ink)">Highlights</p>
                <ul className="mb-5 max-w-105 list-disc pl-5 text-sm leading-[1.55] text-(--muted)">
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
              <div>
                <ul className="mb-4 flex flex-wrap gap-2 list-none p-0 m-0">
                  {project.tags.map((tag) => <li className="cursor-pointer border border-(--line) px-2.5 py-1.75 font-['DM_Mono'] text-[11px] uppercase transition hover:-translate-y-0.5 hover:border-(--coral) hover:shadow-[inset_0_-2px_0_var(--coral)]" key={tag} tabIndex={0}>{tag}</li>)}
                </ul>
                <div className="flex flex-wrap gap-x-5 gap-y-3 font-['DM_Mono'] text-[11px] uppercase">
                  <a className="border-b border-(--ink) pb-1 no-underline" href={project.link} target="_blank" rel="noopener noreferrer">Live demo ↗</a>
                  {project.codeLink && <a className="border-b border-(--line) pb-1 no-underline" href={project.codeLink} target="_blank" rel="noopener noreferrer">Code ↗</a>}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Work