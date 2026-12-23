import { motion } from 'framer-motion';
import { fadeUp } from '../animations/transitions';

export default function Hero() {
  return (
    <section className="pt-32 pb-12 px-6 text-center max-w-3xl mx-auto">
      {/* Main Heading */}
      <motion.h1
        variants={fadeUp}
        initial="initial"
        animate="animate"
        custom={0}
        className="font-display text-5xl sm:text-6xl md:text-7xl text-charcoal leading-[1.1] tracking-tight"
      >
        Context IQ
      </motion.h1>

      {/* Tagline */}
      <motion.p
        variants={fadeUp}
        initial="initial"
        animate="animate"
        custom={1}
        className="mt-4 font-display text-xl sm:text-2xl text-terracotta italic"
      >
        Documents, Deconstructed.
      </motion.p>

      {/* Supporting Copy */}
      <motion.p
        variants={fadeUp}
        initial="initial"
        animate="animate"
        custom={2}
        className="mt-6 text-base sm:text-lg text-charcoal/60 max-w-xl mx-auto leading-relaxed"
      >
        Upload any document. Ask questions in natural language.
        Get precise, cited answers powered by intelligent retrieval.
      </motion.p>
    </section>
  );
}
