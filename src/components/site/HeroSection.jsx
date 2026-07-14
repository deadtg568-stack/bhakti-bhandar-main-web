import { motion } from 'framer-motion'
import { BookOpen, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
}

const CheckCircleIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
)

const features = [
  { label: 'Authentic Temple Rituals' },
  { label: 'Live Darshan Streaming' },
  { label: 'Learn Vedic Chants' },
  { label: 'Divine Blessings & Prosperity' },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-ink py-28 sm:py-32">
      {/* Background Gradient (base tone) */}
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink to-ink-secondary" />

      {/* Full-Screen Centered Background Image with slow zoom (Ken Burns effect) */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <motion.img
          src="/temple_shrine.png"
          alt="Maa Baglamukhi Temple Shrine"
          className="w-full h-full object-cover object-center"
          initial={{ scale: 1 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 22, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        />

        {/* Dark gradient overlay for text legibility (all breakpoints) */}
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/30 to-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/25" />

        {/* Soft radial vignette to focus attention on the center */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(10,5,5,0.05) 0%, rgba(10,5,5,0.55) 100%)',
          }}
        />
      </div>

      {/* Ambient Orbs */}
      <div className="absolute inset-0 z-[1]" style={{
        backgroundImage: `
          radial-gradient(ellipse at 75% 40%, rgba(245,158,11,0.08) 0%, transparent 50%),
          radial-gradient(ellipse at 25% 60%, rgba(245,158,11,0.05) 0%, transparent 40%)
        `,
      }} />

      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 z-[1] opacity-[0.05]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23F59E0B' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Bokeh Effects */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={`bokeh-${i}`}
          className="absolute rounded-full z-[1]"
          style={{
            width: `${4 + Math.random() * 8}px`,
            height: `${4 + Math.random() * 8}px`,
            left: `${10 + Math.random() * 80}%`,
            top: `${Math.random() * 100}%`,
            background: `radial-gradient(circle, rgba(245,158,11,${0.1 + Math.random() * 0.2}), transparent)`,
            filter: 'blur(1px)',
          }}
          animate={{
            y: [0, -(15 + Math.random() * 25), 0],
            opacity: [0, 0.6, 0],
            scale: [0.5, 1.5, 0.5],
          }}
          transition={{
            duration: 6 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Ambient Glows */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`glow-${i}`}
          className="absolute w-40 h-40 rounded-full bg-gold/5 blur-[90px] z-[1]"
          style={{
            left: `${40 + Math.random() * 50}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 5 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Centered Hero Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center"
      >
        {/* Small Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-gold/30 bg-ink/40 backdrop-blur-sm text-gold-light text-xs sm:text-sm font-body tracking-[2px] uppercase shadow-[0_0_20px_rgba(245,158,11,0.08)]"
        >
          <span>🕉️</span> Maa Baglamukhi Temple Shrine
        </motion.div>

        {/* Mantra Heading */}
        <motion.div
          variants={itemVariants}
          className="text-gold font-devanagari text-lg sm:text-xl md:text-2xl tracking-wider mb-4"
        >
          ॥ जय माँ बगलामुखी ॥
        </motion.div>

        {/* Large Title */}
        <motion.h1
          variants={itemVariants}
          className="text-[clamp(2.5rem,7vw,4.5rem)] font-devanagari font-bold leading-[1.15] mb-6"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold">
            श्री माँ बगलामुखी पूजा
          </span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-3 mb-6 justify-center"
        >
          <div className="h-[1px] w-12 bg-gold/40" />
          <Sparkles size={16} className="text-gold" />
          <div className="h-[1px] w-12 bg-gold/40" />
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-text-secondary text-base sm:text-lg font-body leading-relaxed mb-10 max-w-[700px] mx-auto"
        >
          Experience divine blessings through sacred rituals and spiritual offerings.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <Link to="/about" className="w-full sm:w-auto">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="flex items-center justify-center gap-2.5 border-2 border-white/40 text-text-primary px-8 py-4 rounded-full font-heading text-base backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/70"
            >
              <BookOpen size={18} />
              Read More
            </motion.span>
          </Link>
        </motion.div>

        {/* Features Row */}
        <motion.div
          variants={itemVariants}
          className="w-full flex flex-wrap justify-center items-center gap-x-10 gap-y-5"
        >
          {features.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-1 md:border-r md:last:border-r-0 md:border-gold/15 md:pr-10 md:last:pr-0"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gold/10 border border-gold/25 shrink-0">
                <CheckCircleIcon className="w-4 h-4 text-gold-light" />
              </div>
              <span className="text-text-secondary font-body text-sm sm:text-base whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-5 h-9 rounded-full border border-white/15 flex items-start justify-center p-1">
          <motion.div
            className="w-1 h-2.5 bg-gold/60 rounded-full"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
