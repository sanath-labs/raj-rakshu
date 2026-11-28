import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { useCountdown } from "../hooks/useCountdown";
import { weddingData } from "../config/weddingData";

interface TimeUnit {
  value: number;
  label: string;
}

function CountdownBox({ value, label }: TimeUnit) {
  return (
    <div className="flex flex-col items-center justify-center border border-gold/30 bg-champagne rounded-lg px-2 py-4 md:px-6 md:py-8 shadow-sm">
      <div className="relative h-12 md:h-20 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ rotateX: -90, opacity: 0, y: -20 }}
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            exit={{ rotateX: 90, opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="font-serif text-3xl sm:text-4xl md:text-6xl text-maroon-dark tabular-nums"
          >
            {String(value).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="font-sans text-[10px] sm:text-xs md:text-sm text-maroon-dark/70 uppercase tracking-wider mt-2">
        {label}
      </span>
    </div>
  );
}

function GoldenDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-6">
      <span className="block w-12 md:w-20 h-px bg-gradient-to-r from-transparent to-gold-dark/50" />
      <span className="block w-1.5 h-1.5 rotate-45 bg-gold-dark/50" />
      <span className="block w-20 md:w-32 h-px bg-gold-dark/40" />
      <span className="block w-1.5 h-1.5 rotate-45 bg-gold-dark/50" />
      <span className="block w-12 md:w-20 h-px bg-gradient-to-l from-transparent to-gold-dark/50" />
    </div>
  );
}

export default function Countdown() {
  const { days, hours, minutes, seconds, isComplete } = useCountdown(
    weddingData.wedding.dateTime
  );

  const timeUnits: TimeUnit[] = [
    { value: days, label: "Days" },
    { value: hours, label: "Hours" },
    { value: minutes, label: "Minutes" },
    { value: seconds, label: "Seconds" },
  ];

  return (
    <section className="bg-cream py-20 md:py-28 px-6 md:px-8">
      <div className="max-w-3xl mx-auto text-center">
        {/* Heading */}
        <ScrollReveal direction="up">
          <h2 className="font-serif italic text-3xl md:text-5xl text-maroon-dark mb-2">
            Counting the Days
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <GoldenDivider />
        </ScrollReveal>

        {/* Countdown or celebration message */}
        {isComplete ? (
          <ScrollReveal direction="up" delay={0.2}>
            <motion.p
              className="font-script text-3xl md:text-5xl text-maroon-dark mt-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Today is the day! Let the celebration begin.
            </motion.p>
          </ScrollReveal>
        ) : (
          <ScrollReveal direction="up" delay={0.2}>
            <div className="grid grid-cols-4 gap-3 md:gap-4 mt-4">
              {timeUnits.map((unit) => (
                <CountdownBox
                  key={unit.label}
                  value={unit.value}
                  label={unit.label}
                />
              ))}
            </div>
          </ScrollReveal>
        )}

        <ScrollReveal direction="up" delay={0.3}>
          <GoldenDivider />
        </ScrollReveal>
      </div>
    </section>
  );
}
