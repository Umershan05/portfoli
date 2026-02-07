import React from 'react'
import { projects } from "@/data";
import { FaExternalLinkAlt } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa6';
import BlurFade from './magicui/blur-fade';
import { motion } from "framer-motion";


const MobileProject = () => {
  return (
    <div className="hidden max-md:block">
      <BlurFade delay={0.5} inView>
        <h1 className="heading mb-24">
          A small selection of{" "}
          <span className="text-purple">recent projects</span>
        </h1>
      </BlurFade>
      {projects.map((item) => (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          key={item.id}
          className="  w-full h-full mb-20"
        >
          <div className="p-2 bg-black/20 h-full border-white/30 rounded-xl border">
            <img
              src={item.img}
              alt={item.title}
              className="h-full w-full rounded-lg border cursor-pointer"
            />
            <div className=" p-2 flex flex-col justify-center  ml-auto text-white text-3xl font-black">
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
                    <img src={icon} alt="icon5" className="p-1.5" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default MobileProject