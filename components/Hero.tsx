"use client";
import { FaLocationArrow } from "react-icons/fa6";
import { TypewriterEffectSmooth } from "./ui/Typewriter-effect";

import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import { motion } from "framer-motion";
const Hero = () => {
  const words = [
    {
      text: "Hi",
      className: "text-lg sm:!text-xl md:!text-2xl tracking-tight",
    },
    {
      text: "I'm",
      className: "text-lg sm:!text-xl md:!text-2xl tracking-tight",
    },

    {
      text: "Umershan",
      className: "text-lg sm:!text-xl md:!text-2xl text-blue-500 dark:text-blue-500 tracking-tight",
    },
    {
      text: "PK",
      className: "text-lg sm:!text-xl md:!text-2xl text-blue-500 dark:text-blue-500 tracking-tight",
    },
    
    {
      text: ", a",
      className: "text-lg sm:!text-xl md:!text-2xl tracking-tight",
    },
    {
      text: "Software",
      className: "text-lg sm:!text-xl md:!text-2xl tracking-tight",
    },
    
    {
      text: "Developer",
      className: "text-lg sm:!text-xl md:!text-2xl tracking-tight",
    },
    {
      text: "based",
      className: "text-lg sm:!text-xl md:!text-2xl tracking-tight",
    },
    {
      text: "in",
      className: "text-lg sm:!text-xl md:!text-2xl tracking-tight",
    },
    {
      text: "India.",
      className: "text-lg sm:!text-xl md:!text-2xl tracking-tight",
    },
  ];
  const transition = { type: "spring", duration: 3 };
  return (
    <div id="hero" className="pb-20 pt-36 ">
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      <div
        className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]
       absolute top-0 left-0 flex items-center justify-center"
      >
        <div
          className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100
         bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      <div className="flex justify-center relative  z-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
          <TextGenerateEffect
            words="I'm a passionate web developer, creating beautiful and functional digital experiences."
            className="text-center text-[40px] md:text-4xl lg:text-5xl"
          />

          <TypewriterEffectSmooth words={words} />

          <motion.a
            initial={{ opacity: 0, y: 100 }}
            transition={{ ...transition, delay: 2 }}
            whileInView={{ opacity: 1, y: 0 }}
            href="#Projects"
          >
            <MagicButton
              title="Show my work"
              icon={<FaLocationArrow />}
              position="right"
            />
          </motion.a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
