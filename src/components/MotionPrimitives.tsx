import { useRef, type ReactNode } from 'react'
import { motion, useInView, useScroll, useSpring } from 'motion/react'

export const CLASSIC_EASE = [0.16, 1, 0.3, 1] as const

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'none'
  distance?: number
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 24,
}: RevealProps) {
  const initialOffset =
    direction === 'up'
      ? { y: distance, x: 0 }
      : direction === 'left'
        ? { x: -distance, y: 0 }
        : direction === 'right'
          ? { x: distance, y: 0 }
          : { x: 0, y: 0 }

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.7, delay, ease: CLASSIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Editorial Masked Word-by-Word Text Reveal
 * Words rise cleanly out of an overflow-hidden baseline mask.
 */
interface TextRevealProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  delay?: number
  immediate?: boolean
}

export function TextReveal({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const isVisible = immediate || inView
  const words = text.split(' ')
  const Tag = as

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.065,
        delayChildren: immediate ? 0.35 : delay,
      },
    },
  }

  const wordVariants = {
    hidden: { y: '120%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: { duration: 0.78, ease: CLASSIC_EASE },
    },
  }

  return (
    <div ref={ref}>
      <Tag className={className}>
        <motion.span
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="inline"
        >
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
            >
              <motion.span variants={wordVariants} className="inline-block">
                {word}
                {index < words.length - 1 ? '\u00A0' : ''}
              </motion.span>
            </span>
          ))}
        </motion.span>
      </Tag>
    </div>
  )
}

/**
 * Editorial Section Reveal
 * Smoothly lifts the section content into view with an optional drawn gold divider rule.
 */
interface SectionRevealProps {
  children: ReactNode
  className?: string
  showRule?: boolean
  delay?: number
}

export function SectionReveal({
  children,
  className = '',
  showRule = false,
  delay = 0,
}: SectionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.78, delay, ease: CLASSIC_EASE }}
      className={className}
    >
      {showRule && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: delay + 0.1, ease: CLASSIC_EASE }}
          className="mb-10 h-[1px] w-full origin-left bg-gradient-to-r from-[#C49337] via-[#E5DCCB] to-transparent"
        />
      )}
      {children}
    </motion.div>
  )
}

/**
 * Editorial Curtain & Zoom-Settle Photo Reveal
 * Unveils photography via a vertical clip-path curtain while the image gently settles from 1.12x to 1.0x.
 */
interface PhotoRevealProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  delay?: number
  immediate?: boolean
  loading?: 'lazy' | 'eager'
}

export function PhotoReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
  immediate = false,
  loading = 'lazy',
}: PhotoRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.08 })
  const isVisible = immediate || inView
  const effectiveDelay = immediate ? Math.max(delay, 0.22) : delay

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.7 }}
        animate={
          isVisible
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
            : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.7 }
        }
        transition={{ duration: 1.05, delay: effectiveDelay, ease: CLASSIC_EASE }}
        className="h-full w-full"
      >
        <motion.img
          src={src}
          alt={alt}
          loading={loading}
          initial={{ scale: 1.16 }}
          animate={isVisible ? { scale: 1 } : { scale: 1.16 }}
          transition={{ duration: 1.25, delay: effectiveDelay, ease: CLASSIC_EASE }}
          className={imgClassName}
        />
      </motion.div>
    </div>
  )
}

interface StaggerGroupProps {
  children: ReactNode
  className?: string
  stagger?: number
}

export function StaggerGroup({ children, className = '', stagger = 0.08 }: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
            delayChildren: 0.06,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps {
  children: ReactNode
  className?: string
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: CLASSIC_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function ScrollProgressRule() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="pointer-events-none h-[2.5px] w-full origin-left bg-gradient-to-r from-[#C49337] via-[#E5C17B] to-[#148F8D]"
    />
  )
}
