export const profile = {
  name: 'Cade',
  taglineBefore: 'Full-stack engineer crafting clean, aesthetic web experiences — and the systems that power them. I turn ideas into ',
  taglineHighlight: 'interfaces people love to use',
  taglineAfter: '.',
  avatar: '/imgs/linkedin-headshot.png',
  resume: '/resume/cade-duncan-resume.pdf',
}

export const socials = {
  website: 'https://cadeduncan.com',
  github: 'https://github.com/CadeDuncan0',
  linkedin: 'https://www.linkedin.com/in/cade-duncan',
  email: 'cadeduncan72@gmail.com',
}

export const about =
  "I'm a full-stack software engineer at Russell Sigler Inc., where I design and ship internal platforms that replace legacy processes and streamline business-critical workflows. I care about clean architecture, strong developer experience, and building software that measurably moves the needle for the teams that depend on it."

export type ListEntry = {
  letter: string
  gradient: string
  title: string
  sub: string
  date: string
}

export const work: ListEntry[] = [
  {
    letter: 'R',
    gradient: 'linear-gradient(135deg,#00eaff,#0088ff)',
    title: 'Russell Sigler Inc.',
    sub: 'Software Engineer',
    date: '2025 — Present',
  },
  {
    letter: 'R',
    gradient: 'linear-gradient(135deg,#00ffae,#00b37a)',
    title: 'Russell Sigler Inc.',
    sub: 'Software Engineer Intern',
    date: '2024',
  },
]

export const education: ListEntry[] = [
  {
    letter: 'F',
    gradient: 'linear-gradient(135deg,#00eaff,#3366ff)',
    title: 'California State University, Fullerton',
    sub: 'B.S. in Computer Science',
    date: '2023 — 2024',
  },
  {
    letter: 'C',
    gradient: 'linear-gradient(135deg,#ff2bd6,#ff5a5a)',
    title: 'Clovis Community College',
    sub: 'A.S. in Computer Science',
    date: '2021 — 2023',
  },
]

export const skills: string[] = [
  'C#',
  'TypeScript',
  'JavaScript',
  'SQL',
  'Python',
  'ASP.NET Core',
  'React',
  'Next.js',
  'Godot',
  'Claude Code',
  'Codex',
  'Vitest',
]

/**
 * Every card's meta line answers the same two questions in the same order —
 * what the thing is, then where it is in its life — so the line reads as a
 * label rather than a free-form note. `status` is a closed union to keep that
 * second half from drifting into one-off phrasings.
 */
export type ProjectStatus = 'Live' | 'In Development'

export type Project = {
  title: string
  type: string
  status: ProjectStatus
  desc: string
  tags: string[]
  preview: string
  website?: string
  source?: string
}

export const projects: Project[] = [
  {
    title: 'Windows 7 Web OS',
    type: 'Web App',
    status: 'Live',
    desc: 'A recreation of the Windows 7 desktop in the browser, featuring an era-themed login screen, desktop screen, Internet Explorer app, and more. Designed around a customizable, registry-driven config system.',
    tags: ['React', 'Next.js', 'TypeScript'],
    preview: 'url(/imgs/projects/windows7-web-os.svg) center/cover no-repeat, linear-gradient(135deg,#0a2340,#1a5f8a)',
    website: 'https://cadeduncan.com/desktop',
    source: 'https://github.com/CadeDuncan0/portfolio-website-windows7',
  },
  {
    title: 'Stardew Valley Mods',
    type: 'Game',
    status: 'Live',
    desc: 'Open-source C# gameplay mods published to Nexus Mods with 100,000+ downloads. Uses SMAPI event hooks to manage real-time menu states.',
    tags: ['C#', 'SMAPI'],
    preview: 'url(/imgs/projects/stardew-mods.svg) center/cover no-repeat, linear-gradient(135deg,#150a2e,#9b5a18)',
    website: 'https://www.nexusmods.com/profile/Stingrayss/mods',
    source: 'https://github.com/CadeDuncan0/StardewValley',
  },
  {
    title: 'Super Mario Bros.',
    type: 'Game',
    status: 'In Development',
    desc: 'A faithful recreation of the NES-era Super Mario Bros. Built in Godot, replicating the original physics, collision detection, and game-state systems.',
    tags: ['Godot', 'GDScript'],
    preview: 'url(/imgs/projects/super-mario-bros.svg) center/cover no-repeat, linear-gradient(135deg,#3a0d2e,#8a1f63)',
    source: 'https://github.com/CadeDuncan0/Super-Mario-Bros-In-Godot',
  },
  {
    title: 'GameList',
    type: 'Web App',
    status: 'In Development',
    desc: 'A full-stack video game tracking and social platform inspired by AniList, with library tracking, ratings and reviews, activity feeds, and forums.',
    tags: ['React', 'Next.js', 'TypeScript', 'Supabase'],
    preview: 'url(/imgs/projects/gamelist.svg) center/cover no-repeat, linear-gradient(135deg,#141a4d,#3a1f6b)',
  },
]
