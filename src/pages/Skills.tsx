const skillGroups = [
  {
    number: '01',
    title: 'Frontend',
    description: 'Building responsive interfaces with clear structure, thoughtful motion, and accessible interactions.',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    number: '02',
    title: 'Backend',
    description: 'Creating reliable APIs and server-side systems with secure authentication and practical architecture.',
    skills: ['Node.js', 'Express', 'REST APIs', 'JWT', 'Redux Toolkit', 'RTK Query'],
  },
  {
    number: '03',
    title: 'Database & Tools',
    description: 'Managing application data and shipping projects with a consistent, collaborative workflow.',
    skills: ['MongoDB', 'Mongoose', 'Git', 'GitHub', 'Postman', 'Vercel'],
  },
]

function Skills() {
  return (
    <section className="border-t border-(--line) bg-(--paper) px-[3vw] py-28 max-md:px-0 max-md:py-19.5" id="skills">
      <div className="mb-17.5 flex items-end justify-between max-md:mb-11.25 max-md:block">
        <p className="m-0 mb-8 font-['DM_Mono'] text-[11px] uppercase tracking-[.03em] text-(--muted) max-md:mb-6.25">Skills / Toolkit</p>
        <h2 className="m-0 max-w-145 text-[clamp(48px,6vw,88px)] leading-[.95] font-medium tracking-[-.06em] max-md:text-[clamp(42px,11vw,58px)]">What I use <span aria-hidden="true" className="text-[.55em] text-(--coral)">↘</span></h2>
      </div>
      <div className="grid grid-cols-1 gap-4.5 md:grid-cols-3">
        {skillGroups.map((group) => (
          <article
            className="skill-card min-h-0 rounded-4.5 border border-(--line) p-7 transition duration-250 hover:-translate-y-1.5 hover:border-(--coral) max-md:p-5 md:min-h-97.5"
            key={group.number}
          >
            <div className="flex items-start justify-between">
              <span className="font-['DM_Mono'] text-[11px] text-(--coral)">{group.number}</span>
              <h3 className="m-0 text-right text-[38px] leading-none tracking-[-0.06em] md:text-[clamp(32px,3.2vw,46px)]">{group.title}</h3>
            </div>
            <p className="my-10 max-w-75 leading-[1.55] text-(--muted) md:my-14">{group.description}</p>
            <ul className="flex flex-wrap gap-2 p-0 m-0 list-none">
              {group.skills.map((skill) => (
                <li
                  className="rounded-full border border-(--line) px-2.5 py-2 font-['DM_Mono'] text-[10px] uppercase"
                  key={skill}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
