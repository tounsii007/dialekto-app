import { motion } from 'framer-motion';

export function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Top-left violet orb */}
      <motion.div
        animate={{ x: [0, 80, -40, 0], y: [0, -50, 60, 0], scale: [1, 1.1, .92, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full bg-gradient-to-br from-violet-500/40 to-fuchsia-500/20 blur-3xl"
      />
      {/* Right cyan/blue orb */}
      <motion.div
        animate={{ x: [0, -60, 50, 0], y: [0, 70, -40, 0], scale: [1, .93, 1.06, 1] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut', delay: -10 }}
        className="absolute top-1/3 -right-40 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-cyan-400/35 to-blue-500/20 blur-3xl"
      />
      {/* Bottom amber/rose orb */}
      <motion.div
        animate={{ x: [0, 50, -60, 0], y: [0, -60, 40, 0], scale: [1, 1.08, .94, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut', delay: -16 }}
        className="absolute bottom-0 left-1/4 w-[620px] h-[620px] rounded-full bg-gradient-to-br from-amber-400/30 to-rose-500/25 blur-3xl"
      />

      {/* Subtle noise texture */}
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage:
            'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'120\' height=\'120\'><filter id=\'n\'><feTurbulence baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/></filter><rect width=\'120\' height=\'120\' filter=\'url(%23n)\'/></svg>")'
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 dark:bg-gradient-to-t dark:from-black/40 dark:via-transparent dark:to-transparent pointer-events-none" />
    </div>
  );
}
