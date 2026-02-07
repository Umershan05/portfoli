import IconCloud from "@/components/magicui/icon-cloud";

const slugs = [
  "typescript",
  "javascript",
  "dart",
  "java",
  "react",
  "flutter",
  "html5",
  "css3",
   "nodedotjs",
  "express",
  "nextdotjs",
  "prisma",
  "amazonaws",
  "postgresql",
  "firebase",
  "vercel",
  "git",
  "github",
  "gitlab",
  "visualstudiocode",
  "figma",
  
];

export function IconCloudComponenet() {
  return (
    <div className="relative flex h-full w-full max-w-[33rem] items-center justify-center overflow-hidden rounded-lg  bg-transparent border-0 px-10 pb-10 pt-8 ">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}
