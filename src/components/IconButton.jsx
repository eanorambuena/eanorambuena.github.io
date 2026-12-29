import { AnimatePresence, motion } from 'motion/react'

const HIDDEN = { scale: 0.75, opacity: 0 }

// A square button for an icon. With `animateKey`, the icon fades into the next one when the key changes.
export default function IconButton({ ariaLabel, animateKey, children, className = '', ...rest }) {
  const animated = animateKey !== undefined

  return (
    <button
      aria-label={ariaLabel}
      {...rest}
      className={`w-11 h-11 rounded-xl border border-border inline-flex items-center justify-center text-secondary hover:text-primary transition-colors bg-surface-white/5 hover:bg-surface-white/10 ${animated ? 'relative ' : ''}${className}`}
    >
      {animated ? (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={animateKey}
            initial={HIDDEN}
            animate={{ scale: 1, opacity: 1 }}
            exit={HIDDEN}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="flex"
          >
            {children}
          </motion.span>
        </AnimatePresence>
      ) : children}
    </button>
  )
}
