import { motion } from 'motion/react'
import { EMAIL, SOCIAL } from '../data/site'
import { useLang } from '../i18n/useLang.jsx'
import Icon from './Icon.jsx'

const SOCIAL_LINKS = [
  { name: 'GitHub', icon: 'github', href: SOCIAL.github },
  { name: 'LinkedIn', icon: 'linkedin', href: SOCIAL.linkedin },
  { name: 'X', icon: 'x', href: SOCIAL.x },
]

const TITLE_WORDS = [
  { text: 'Emmanuel', className: 'text-primary' },
  { text: 'Norambuena', className: 'gradient-text' },
]

// Props of an element that appears `delay` seconds after the page, moving up `distance` pixels.
const appear = (delay, distance) => ({
  initial: { opacity: 0, y: distance },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay },
})

export default function HeroContent() {
  const { t } = useLang()

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <motion.p
          className="text-accent font-mono text-sm tracking-widest uppercase"
          {...appear(0.1, 10)}
        >
          {t.hero.tagline}
        </motion.p>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
          {TITLE_WORDS.map((word, i) => (
            <motion.span
              key={word.text}
              initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.15, ease: 'easeOut' }}
              className={`block ${word.className}`}
            >
              {word.text}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="text-2xl text-secondary leading-relaxed text-pretty max-w-lg"
          {...appear(0.6, 15)}
        >
          {t.hero.desc}
        </motion.p>
      </div>
      <motion.dl className="grid grid-cols-[1fr_1fr_1.25fr] gap-3 max-w-lg" {...appear(0.7, 15)}>
        {t.hero.metrics.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end bg-surface/60 border border-border rounded-xl px-1.5 py-3.5 text-center">
            <dt className="text-sm leading-snug text-secondary mt-1">{label}</dt>
            <dd className="text-[1.375rem] lg:text-[1.75rem] leading-tight font-bold text-accent whitespace-nowrap">{value}</dd>
          </div>
        ))}
      </motion.dl>
      <motion.div
        className="flex flex-wrap gap-4"
        {...appear(0.8, 15)}
      >
        <a
          href={`mailto:${EMAIL}`}
          className="px-8 py-3.5 bg-accent-strong hover:brightness-110 rounded-xl font-medium text-white transition-all duration-300 border border-accent-strong"
        >
          {t.hero.btnContact}
        </a>
        <button
          onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-8 py-3.5 border border-accent/30 hover:border-accent/60 rounded-xl font-medium text-secondary hover:text-primary transition-all duration-300 active:scale-95"
        >
          {t.hero.btnProjects}
        </button>
      </motion.div>
      <motion.div
        className="flex text-secondary -ml-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.0 }}
      >
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 flex items-center justify-center hover:text-accent hover:scale-110 transition-all duration-200"
            aria-label={`${link.name} (opens in new tab)`}
          >
            <Icon name={link.icon} className="w-5 h-5" />
          </a>
        ))}
      </motion.div>
    </div>
  )
}
