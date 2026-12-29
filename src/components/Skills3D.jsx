import { useState } from 'react'
import { motion } from 'motion/react'
import { Package, PackageOpen } from 'lucide-react'
import { skillGroups } from '../data/skills'

// Every box goes up and down at its own pace.
const float = (index) => ({
  y: [0, -6, 0],
  transition: { duration: 3 + index * 0.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 },
})

function SkillTag({ name, color, index }) {
  return (
    <motion.span
      className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
      initial={{ opacity: 0, y: -8, scale: 0.8 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        color: 'var(--primary)',
        backgroundColor: `${color}18`,
        border: `1px solid ${color}44`,
      }}
      transition={{ delay: 0.1 + index * 0.05, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{ scale: 1.15, backgroundColor: `${color}30`, transition: { duration: 0.2 } }}
    >
      {name}
    </motion.span>
  )
}

function SkillBox({ group, index }) {
  const [isOpen, setIsOpen] = useState(false)
  const Box = isOpen ? PackageOpen : Package

  return (
    <motion.div
      className="relative flex flex-col items-center py-5 px-3 rounded-2xl bg-surface-elevated/40 border cursor-pointer select-none"
      style={{ borderColor: isOpen ? `${group.color}44` : 'var(--border)' }}
      animate={float(index)}
      whileHover={{
        scale: 1.08,
        transition: { type: 'spring', stiffness: 300, damping: 12 },
      }}
      onHoverStart={() => setIsOpen(true)}
      onHoverEnd={() => setIsOpen(false)}
      onTap={() => setIsOpen((value) => !value)}
      whileTap={{ scale: 0.95 }}
      tabIndex={0}
      role="button"
      aria-label={`${group.title} skills`}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
    >
      <motion.div
        className="flex items-center justify-center mb-1"
        animate={{
          scale: isOpen ? 1.12 : 1,
          rotate: isOpen ? [0, -5, 5, -5, 0] : 0,
        }}
        transition={{ duration: isOpen ? 0.4 : 0.3 }}
      >
        <Box size={56} strokeWidth={1.5} color={group.color} />
      </motion.div>

      <motion.span
        className="text-xs font-bold uppercase tracking-[0.18em] mb-2"
        animate={{
          color: isOpen ? group.color : 'var(--muted)',
          textShadow: isOpen ? `0 0 20px ${group.color}44` : 'none',
        }}
        transition={{ duration: 0.3 }}
      >
        {group.title}
      </motion.span>

      <div className="flex flex-wrap justify-center gap-1.5 min-h-[52px]">
        {group.skills.map((name, i) => <SkillTag key={name} name={name} color={group.color} index={i} />)}
      </div>
    </motion.div>
  )
}

export default function Skills3D() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 max-w-5xl mx-auto">
      {skillGroups.map((group, i) => <SkillBox key={group.title} group={group} index={i} />)}
    </div>
  )
}
