import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, Sparkles, Download, Phone } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useState, useEffect } from "react";

/* ------------------------------------------------------------------ */
/*  Logo animé : entrée latérale + halo orange + flottement + hover    */
/* ------------------------------------------------------------------ */
interface LogoBadgeProps {
  src: string;
  alt: string;
  side: "left" | "right";
  delay: number;
}

const LogoBadge = ({ src, alt, side, delay }: LogoBadgeProps) => {
  const reduceMotion = useReducedMotion();
  const fromX = side === "left" ? -90 : 90;
  const entranceDuration = 1.1;

  return (
    // 1) Entrée : depuis le côté, zoom léger + fondu (les deux logos partagent le même delay)
    <motion.div
      className="flex-shrink-0"
      initial={{ opacity: 0, x: reduceMotion ? 0 : fromX, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{
        delay,
        duration: entranceDuration,
        ease: [0.16, 1, 0.3, 1],
      }}
      // 2) Survol : agrandissement délicat
      whileHover={{ scale: 1.08 }}
    >
      {/* 3) Flottement continu (démarre après l'entrée, phases opposées gauche/droite) */}
      <motion.div
        className="relative"
        animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay + entranceDuration + (side === "left" ? 0 : 1.2),
        }}
      >
        {/* 4) Halo lumineux orange, pulsation lente */}
        <motion.div
          aria-hidden
          className="absolute -inset-3 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(249,115,22,0.45) 0%, rgba(249,115,22,0.18) 45%, rgba(249,115,22,0) 70%)",
            filter: "blur(10px)",
          }}
          initial={{ opacity: 0 }}
          animate={
            reduceMotion
              ? { opacity: 0.5 }
              : { opacity: [0.35, 0.75, 0.35], scale: [1, 1.1, 1] }
          }
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: delay + 0.6,
          }}
        />

        <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-full overflow-hidden bg-white border-[3px] border-highlight shadow-xl shadow-highlight/20 p-1">
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-contain rounded-full"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

const Hero = () => {
  const { t } = useLanguage();
  const { scrollY } = useScrollAnimation();
  const [showGreeting, setShowGreeting] = useState(true);
  const [typedText, setTypedText] = useState("");
  const greetingText = "It's Hermenio";

  const heroOpacity = Math.max(1 - scrollY / 700, 0);

  // Typewriter + timing plus doux
  useEffect(() => {
    if (!showGreeting) return;

    let currentIndex = 0;
    const typeSpeed = 80;
    const pauseAfterTyping = 2800;

    const typeInterval = setInterval(() => {
      if (currentIndex < greetingText.length) {
        setTypedText((prev) => greetingText.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(typeInterval);

        setTimeout(() => {
          setShowGreeting(false);
        }, pauseAfterTyping);
      }
    }, typeSpeed);

    return () => clearInterval(typeInterval);
  }, [showGreeting]);

  // Reset plus espacé
  useEffect(() => {
    if (!showGreeting) {
      const timeout = setTimeout(() => {
        setTypedText("");
        setShowGreeting(true);
      }, 8000);

      return () => clearTimeout(timeout);
    }
  }, [showGreeting]);

  const logosDelay = showGreeting ? 1.2 : 0.5;

  return (
    <section
      id="home"
      className="flex min-h-[100dvh] items-center justify-center relative pt-[env(safe-area-inset-top)]"
      style={{ opacity: heroOpacity }}
    >
      <div className="section-container">
        <motion.div
          className="text-center space-y-6 sm:space-y-8"
          layout
          transition={{
            layout: { duration: 0.7, ease: "easeOut" },
          }}
        >
          {/* <AnimatePresence mode="popLayout">
            {showGreeting && (
              <motion.div
                key="greeting"
                initial={{ opacity: 0, y: -40, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{
                  opacity: 0,
                  y: -70,
                  scale: 0.85,
                  transition: {
                    duration: 0.85,
                    ease: [0.4, 0, 0.2, 1],
                  },
                }}
                transition={{
                  duration: 0.9,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mb-6 sm:mb-6"
              >
                <motion.div
                  className="inline-flex items-center gap-3 text-2xl sm:text-3xl font-light tracking-wide text-highlight/90"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                >
                  <Sparkles className="w-6 h-6" />
                  <span className="font-mono">{typedText}</span>
                  <Sparkles className="w-6 h-6" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence> */}

          {/* Portrait central + logos des établissements */}
          <div className="mb-8 sm:mb-10 flex items-center justify-center gap-4 sm:gap-8">
            {/* Logo ENI (entre par la gauche) */}
            <LogoBadge
              src="/ENI.webp"
              alt="Logo ENI Fianarantsoa"
              side="left"
              delay={logosDelay}
            />

            {/* Portrait */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: showGreeting ? 1.0 : 0.3,
                duration: 0.9,
              }}
              whileHover={{ scale: 1.06, rotate: 4 }}
              className="flex-shrink-0"
            >
              <Avatar className="h-40 w-40 sm:h-48 sm:w-48 border-4 border-highlight/80 shadow-2xl shadow-highlight/20">
                <AvatarImage src="/Menoh.webp" alt="Portrait" />
                <AvatarFallback className="text-5xl font-bold bg-accent text-white">
                  MENOH
                </AvatarFallback>
              </Avatar>
            </motion.div>

            {/* Logo Université d'Andrainjato (entre par la droite) */}
            <LogoBadge
              src="/Andrainjato.webp"
              alt="Logo Université d'Andrainjato"
              side="right"
              delay={logosDelay}
            />
          </div>

          {/* Titre principal */}
          <motion.h1
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold mb-6 leading-tight"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: showGreeting ? 1.5 : 0.7,
              duration: 1.1,
              ease: "easeOut",
            }}
          >
            <motion.span
              className="text-highlight block sm:inline"
              whileHover={{ scale: 1.04 }}
            >
              {t("itStudent")}
            </motion.span>{" "}
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: showGreeting ? 2 : 1,
                duration: 1,
                ease: "easeOut",
              }}
            >
              {t("asrAndGl")}
            </motion.span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: showGreeting ? 1.7 : 0.9,
              duration: 0.9,
            }}
          >
            {t("heroDescription")}
          </motion.p>

          {/* Boutons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: showGreeting ? 1.9 : 1.1,
              duration: 0.9,
            }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              href="#about"
              className="inline-flex items-center px-6 py-3 text-lg font-medium rounded-full bg-highlight text-primary hover:bg-highlight/90 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t("learnMore")}
            </motion.a>

            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-lg font-medium rounded-full bg-transparent border-2 border-highlight text-highlight hover:bg-highlight/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-5 h-5" />
              {t("contactMe")}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Flèche qui descend */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: [0, 14, 0] }}
        transition={{
          opacity: { delay: 1.8, duration: 1.2 },
          y: {
            duration: 2.4,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          },
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <ArrowDown className="w-7 h-7 sm:w-8 sm:h-8 text-highlight/80" />
      </motion.div>
    </section>
  );
};

export default Hero;