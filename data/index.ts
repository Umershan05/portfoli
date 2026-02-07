export const navItems = [
  { name: "About" },
  { name: "Projects" },
  { name: "Experience" },
  { name: "Contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/bg.png",
    spareImg: "",

    initialState: { opacity: 0, scale: 0.8 },
    whileInView: { opacity: 1, scale: 1 },
  },

  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-4",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    initialState: { opacity: 0, scale: 0.8 },
    whileInView: { opacity: 1, scale: 1 },
    spareImg: "",
  },

  {
    id: 3,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    initialState: { opacity: 0, x: -300 },
    whileInView: { opacity: 1, x: 0 },
    spareImg: "/b4.svg",
  },

  {
    id: 4,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "",

    initialState: { opacity: 0, x: 300 },
    whileInView: { opacity: 1, x: 0 },
    spareImg: "/grid.svg",
  },
  {
    id: 5,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",

    initialState: { opacity: 0, x: -300 },
    whileInView: { opacity: 1, x: 0 },
    spareImg: "",
  },
];

export const projects = [
  {
    id: 2,
    title: "Wonky",
    des: "E-commerce platform for clothing using the MERN stack, featuring a user-friendly interface, responsive design, and secure checkout process.",
    img: "/work/wonky.png",
    iconLists: [
      "/next.svg",
      "/tail.svg",
      "/ts.svg",
      "/c.svg",
      "/fm.svg",
      "/mongodb.png",
      "/nodejs.png",
    ],
    gitLink: "https://github.com/Umershan05/wonky",
    link: "https://tranquil-zuccutto-3de781.netlify.app/",
  },
 
  {
    id: 1,
    title: "Nicorai",
    des: "Company Website",
    img: "/work/nicorai.png",
    iconLists: ["/re.svg", "/css.png", "/bootstrap.png"],
   // gitLink: "",
    link: "https://www.nicor.ai/",
  },
  {
    id: 3,
    title: "Coffiee labs",
    des: "An e-commerce platform for a Saudi coffee retailer, designed to showcase and sell premium coffee products online",
    img: "/work/coff.png",
    iconLists: ["/re.svg", "/fm.svg", "emailjs.png"],
    gitLink: "https://github.com/Umershan05/coffiee",
    link: "https://coffiee-1tax.vercel.app/#home",
  },


];

export const testimonials = [
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Software Developer",
    desc: "I leverage RAG, n8n, and React.js to build high-performance AI websites and automation tools that save hours of manual work for Nicorai Pvt Ltd. My focus is on combining seamless UI/UX design with powerful backend automation to drive measurable user engagement",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "MERN Stack  Intern",
    desc: "Assisted in the development of a web-based platform using React.js, enhancing interactivity.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },

  {
    id: 3,
    title: "IOT Web Developer Internship",
    desc: "Led the dev of a mobile app for a client, from initial concept to deployment on app stores.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Freelance Frontend Developer",
    desc: "Developed and maintained user-facing features using modern frontend technologies.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    link: "https://github.com/Umershan05",
    img: "/git.svg",
  },
  {
    id: 2,
    link: "https://www.instagram.com/umershan_",
    img: "/insta.svg",
  },
  {
    id: 3,
    link: "https://www.linkedin.com/in/umershan-pk-66b46427b",
    img: "/link.svg",
  },
];
