"use client";
import { TypewriterEffectSmooth } from "./ui/Typewriter-effect";
export function TypewriterEffectSmoothDemo() {
  const words = [
    {
      text: "Hi! .",
      className: " !text-2xl",
    },
    {
      text: "Mohammed",
      className: "text-blue-500 dark:text-blue-500  !text-2xl",
    },
    {
      text: "Umershan VK",
      className: "text-blue-500 dark:text-blue-500  !text-2xl",
    },
    {
      text: ", a",
      className: " !text-2xl",
    },
    {
      text: "Full",
      className: "!text-2xl",
    },
    {
      text: "Stack",
      className: "!text-2xl",
    },
    {
      text: "Developer",
      className: "!text-2xl",
    },
    {
      text: "based",
      className: "!text-2xl",
    },
    {
      text: "in",
      className: "!text-2xl",
    },
    {
      text: "India",
      className: "!text-2xl",
    },
    // I'm Mohammed Umershan VK, a Full Stack Developer based in India
  ];
  return (
    <div className="flex flex-col items-center text-xs justify-center h-[40rem]  ">
      <TypewriterEffectSmooth words={words} />
    </div>
  );
}
