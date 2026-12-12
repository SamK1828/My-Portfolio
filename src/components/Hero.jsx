// /* eslint-disable no-unused-vars */
// import { motion } from "framer-motion";
// import { FaJava, FaReact, FaPython, FaDatabase, FaDownload, FaHandshake } from "react-icons/fa";
// import { SiSpring } from "react-icons/si";
// // import profileImg from "/images/profile-shadow.png";

// /**
//  * Hero component displays the main introduction section with profile image, animated tech icons,
//  * and call-to-action buttons. No props are required.
//  */
// const Hero = () => {
//   return (
//     <section
//       id="home"
//       className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white relative overflow-hidden"
//     >
//       {/* LEFT CONTENT */}
//       <div className="md:w-1/2 space-y-5 text-center md:text-left mt-16 md:mt-0">
//         <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
//           <span className="block text-cyan-400">Samarth Deelip</span>
//           <span className="block text-cyan-400">Kalegaonkar</span>
//         </h1>
//         <p className="text-gray-300 text-lg tracking-wide">
//           Computer Engineering Graduate
//         </p>
//         <h3 className="text-2xl font-semibold text-cyan-400">
//           Java Full Stack Developer
//         </h3>
//         <p className="text-gray-400 max-w-lg">
//           Passionate about solving real-world problems with creative code and
//           modern technology. Specializing in Java ecosystem and full-stack
//           development.
//         </p>

//         <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
//           <button className="px-6 py-3 bg-cyan-400 text-black font-semibold rounded-md hover:bg-transparent border-2 border-cyan-400 hover:text-cyan-400 transition-all flex items-center justify-center gap-2">
//             <FaHandshake className="inline-block mr-2" />Hire Me
//           </button>
//           <button className="px-6 py-3 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-md hover:bg-cyan-400 hover:text-black transition-all">
//             <FaDownload className="inline-block mr-2" />Download Résumé
//           </button>
//         </div>
//       </div>

//       {/* RIGHT IMAGE */}
//       <div className="md:w-1/2 flex justify-center items-center mt-12 md:mt-0 relative">
//         {/* Glowing Circular Border */}
//         <motion.div
//           className="absolute w-[330px] h-[330px] md:w-[400px] md:h-[400px] rounded-full border-4 border-cyan-400"
//           animate={{
//             rotate: 360,
//           }}
//           transition={{
//             repeat: Infinity,
//             duration: 12,
//             ease: "linear",
//           }}
//         ></motion.div>


//         <div className="relative z-10 w-[300px] h-[300px] md:w-[320px] md:h-80 rounded-full overflow-hidden border-4 border-cyan-400">
//           <img
//             src="/images/profile-shadow.png"
//             alt="Samarth Kalegaonkar"
//             className="w-full h-full object-cover object-top brightness-110 contrast-110 hover:scale-105 transition-all duration-500"
//           />
//         </div>

//         {/* Floating Tech Icons */}
//         <motion.div
//           className="absolute top-[-20px] left-[30%] bg-[#0f2027] p-3 rounded-xl border border-cyan-400"
//           animate={{ y: [0, -10, 0] }}
//           transition={{ repeat: Infinity, duration: 3 }}
//         >
//           <FaJava className="text-cyan-400 text-2xl" />
//         </motion.div>

//         <motion.div
//           className="absolute bottom-[-20px] left-[30%] bg-[#0f2027] p-3 rounded-xl border border-cyan-400"
//           animate={{ y: [0, 10, 0] }}
//           transition={{ repeat: Infinity, duration: 3, delay: 1 }}
//         >
//           <FaDatabase className="text-cyan-400 text-2xl" />
//         </motion.div>

//         <motion.div
//           className="absolute top-[20%] right-[-25px] bg-[#0f2027] p-3 rounded-xl border border-cyan-400"
//           animate={{ y: [0, -10, 0] }}
//           transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
//         >
//           <SiSpring className="text-cyan-400 text-2xl" />
//         </motion.div>

//         <motion.div
//           className="absolute bottom-[10%] right-[5px] bg-[#0f2027] p-3 rounded-xl border border-cyan-400"
//           animate={{ y: [0, 10, 0] }}
//           transition={{ repeat: Infinity, duration: 3, delay: 1.5 }}
//         >
//           <FaReact className="text-cyan-400 text-2xl" />
//         </motion.div>

//         <motion.div
//           className="absolute bottom-[50%] left-[-20px] bg-[#0f2027] p-3 rounded-xl border border-cyan-400"
//           animate={{ y: [0, -10, 0] }}
//           transition={{ repeat: Infinity, duration: 3, delay: 1 }}
//         >
//           <FaPython className="text-cyan-400 text-2xl" />
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Hero;


/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaPython,
  FaDatabase,
  FaDownload,
  FaHandshake,
} from "react-icons/fa";
import { SiSpring } from "react-icons/si";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-20 bg-gradient-to-br from-[#0a192f] via-[#102f3f] to-[#1e4154] text-white relative overflow-hidden"
    >
      {/* LEFT CONTENT */}
      <div className="md:w-1/2 space-y-5 text-center md:text-left mt-16 md:mt-0">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight ">
          <span className="block text-cyan-400">Samarth Deelip</span>
          <span className="block text-cyan-400">Kalegaonkar</span>
        </h1>
        <p className="text-gray-300 text-lg tracking-wide">
          Computer Engineering Graduate
        </p>
        <h3 className="text-2xl font-semibold text-cyan-400">
          Java Full Stack Developer
        </h3>
        <p className="text-gray-400 max-w-lg">
          Passionate about solving real-world problems with creative code and
          modern technology. Specializing in Java ecosystem and full-stack
          development.
        </p>

        <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
          <button className="px-6 py-3 bg-cyan-400 text-black font-semibold rounded-md hover:bg-transparent border-2 border-cyan-400 hover:text-cyan-400 transition-all flex items-center justify-center gap-2">
            <FaHandshake className="inline-block" />
            Hire Me
          </button>
          <button className="px-6 py-3 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-md hover:bg-cyan-400 hover:text-black transition-all flex items-center justify-center gap-2">
            <FaDownload className="inline-block" />
            Download Résumé
          </button>
        </div>
      </div>

      {/* RIGHT IMAGE + ANIMATION */}
      <div className="md:w-1/2 flex justify-center items-center mt-12 md:mt-0 relative">
        {/* /* OUTER ROTATING RING  */}


        {/* INNER STATIC RING */}
        {/* <div className="absolute w-[320px] h-80 rounded-full border border-cyan-400 opacity-50"></div> */}

          <motion.div
            className="absolute z-1 w-full h-full md:w-[350px] md:h-[350px] overflow-hidden border rounded-full"
            style={{
                borderImage: "conic-gradient(#00f5ff 0deg,#09c 90deg,#7c3aed 180deg,#00d4db 270deg,#00f5ff 360deg) 2",
                borderStyle: "solid",
                borderWidth: "3px",
                borderRadius: "50%", // ensure the rotating ring stays circular
              }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              />
        <div className="relative w-[350px] h-[350px] rounded-full overflow-hidden border-cyan-300">

          <img
            src="/images/Profile.webp"
            alt="Samarth Kalegaonkar"
            className="w-full h-full object-cover object-top brightness-110 contrast-110 hover:scale-105 transition-all duration-500"
          />
        </div>

        {/* FLOATING TECH ICONS */}
        <motion.div
          className="absolute top-[-20px] left-[40%] bg-[#0f2027] p-3 rounded-xl border border-cyan-400"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          <FaJava className="text-cyan-400 text-2xl" />
        </motion.div>

        <motion.div
          className="absolute bottom-[-15px] left-[46%] bg-[#0f2027] p-3 rounded-xl border border-cyan-400"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 3, delay: 1 }}
        >
          <FaDatabase className="text-cyan-400 text-2xl" />
        </motion.div>

        <motion.div
          className="absolute top-[25%] right-[-25px] bg-[#0f2027] p-3 rounded-xl border border-cyan-400"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
        >
          <SiSpring className="text-cyan-400 text-2xl" />
        </motion.div>

        <motion.div
          className="absolute bottom-[15%] right-[5px] bg-[#0f2027] p-3 rounded-xl border border-cyan-400"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 3, delay: 1.5 }}
        >
          <FaReact className="text-cyan-400 text-2xl" />
        </motion.div>

        <motion.div
          className="absolute bottom-[50%] left-[-25px] bg-[#0f2027] p-3 rounded-xl border border-cyan-400"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3, delay: 1 }}
        >
          <FaPython className="text-cyan-400 text-2xl" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
