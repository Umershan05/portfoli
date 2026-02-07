import React, { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { projects } from "@/data";
import BlurFade from "./magicui/blur-fade";
import { FaGithub } from "react-icons/fa6";
import { FaExternalLinkAlt } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const RecentProjects = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".photo:not(:first-child)", { opacity: 0, scale: 0.5 });

      const animation = gsap.to(".photo:not(:first-child)", {
        opacity: 1,
        scale: 1,
        stagger: 1,
      });

      ScrollTrigger.create({
        trigger: ".gallery",
        start: "top top",
        end: "bottom bottom",
        pin: ".rightblock",
        animation: animation,
        scrub: true,
      });
    });

    return () => ctx.revert();
  }, []);


  return (
    <div id="Projects" className="max-md:hidden block">
      <BlurFade delay={0.5} inView>
        <h1 className="heading">
          A small selection of{" "}
          <span className="text-purple">recent projects</span>
        </h1>
      </BlurFade>
      <div className="gallery flex gap-10">
        <div className="rightblock w-1/2 h-screen flex flex-col justify-center">
          <div className="w-[42vw] h-[28vw] relative round">
            {projects.map((item) => (
              <div key={item.id} className="photo absolute w-full h-full">
                <div className="p-2 bg-black/20 h-full border-white/30 rounded-xl border">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full rounded-lg border cursor-pointer"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className=" w-1/2 ml-auto ">
          {projects.map((item) => (
            <div key={item.id}>
              <div className="details h-screen flex flex-col justify-center w-[40vw] ml-auto text-white text-3xl font-black">
                {item.title}
                <span className="text-base font-normal">{item.des}</span>
                <div className="flex gap-2 mt-5">
                  <a
                    className={`${
                      item.link == "" && "hidden"
                    } text-sm p-2.5 px-4 border font-medium  rounded-lg flex gap-2 justify-center items-center`}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaExternalLinkAlt /> View
                  </a>
                  <a
                    className=" text-sm p-2.5 px-4 border font-medium  rounded-lg flex gap-2 justify-center items-center"
                    href={item.gitLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub /> Git Hub
                  </a>
                </div>
                <div className="flex mt-10">
                  {item.iconLists.map((icon, index) => (
                    <div
                      key={index}
                      className="border  border-white/[.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                      style={{
                        transform: `translateX(-${5 * index + 2}px)`,
                      }}
                    >
                      <img src={icon} alt="icon5" className="p-2" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>{" "}
    </div>
  );
};

export default RecentProjects;
