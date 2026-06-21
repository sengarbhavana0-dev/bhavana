// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";

// export default function Loader() {
//     const [progress, setProgress] = useState(0);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setProgress((prev) => (prev >= 100 ? 100 : prev + 2));
//         }, 40);

//         return () => clearInterval(interval);
//     }, []);

//     return (
//         <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-green-50 z-[9999]">
//             <div className="text-center px-6 w-full max-w-md">
//                 {/* Circle Loader */}
//                 <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
//                     {/* Outer Glow Ring */}
//                     <div className="absolute inset-0 rounded-full border-[10px] border-gray-100 shadow-inner" />
                    
//                     {/* Rotating Gradient Ring 1 */}
//                     <motion.div
//                         className="absolute inset-0 rounded-full border-[10px] border-transparent border-t-red-500 border-r-green-500"
//                         animate={{ rotate: 360 }}
//                         transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
//                     />
                    
//                     {/* Rotating Ring 2 (opposite direction) */}
//                     <motion.div
//                         className="absolute inset-0 rounded-full border-[10px] border-transparent border-b-orange-400 border-l-green-400"
//                         animate={{ rotate: -360 }}
//                         transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
//                     />

//                     {/* Inner Pulse Ring */}
//                     <motion.div
//                         className="absolute inset-2 rounded-full bg-gradient-to-r from-red-100 to-green-100 opacity-50"
//                         animate={{ scale: [1, 1.1, 1] }}
//                         transition={{ duration: 1, repeat: Infinity }}
//                     />

//                     {/* Logo Circle */}
//                     <motion.div 
//                         className="w-32 h-32 rounded-full bg-white flex items-center justify-center shadow-2xl border-4 border-red-100 z-10"
//                         whileHover={{ scale: 1.05 }}
//                         transition={{ type: "spring", stiffness: 300 }}
//                     >
//                         <div className="text-center">
//                             <motion.div 
//                                 className="text-4xl font-bold font-['Poppins']"
//                                 animate={{ scale: [1, 1.05, 1] }}
//                                 transition={{ duration: 1, repeat: Infinity }}
//                             >
//                                 <span className="text-red-600">i</span>
//                                 <span className="text-gray-800">am</span>
//                                 <span className="text-green-600">FRESH</span>
//                             </motion.div>
//                             <p className="text-xs text-gray-500 mt-1">Fresh & Pure</p>
//                         </div>
//                     </motion.div>
//                 </div>

//                 {/* Welcome Text */}
//                 <motion.h1
//                     className="text-gray-700 text-2xl md:text-3xl font-semibold tracking-wide mt-6"
//                     initial={{ opacity: 0, y: 15 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.6 }}
//                 >
//                     Welcome to
//                 </motion.h1>

//                 <motion.h2
//                     className="bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent text-4xl md:text-5xl font-extrabold mt-2 leading-tight"
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     transition={{ duration: 0.7, delay: 0.2 }}
//                 >
//                     iam<span className="text-green-600">FRESH</span>
//                 </motion.h2>

//                 <motion.p 
//                     className="text-gray-500 mt-2 text-sm"
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     transition={{ delay: 0.3 }}
//                 >
//                     Fresh Meat, Seafood & More
//                 </motion.p>

//                 {/* Progress Bar */}
//                 <div className="mt-8 w-full bg-gray-200 rounded-full h-2.5 overflow-hidden shadow-inner">
//                     <motion.div
//                         className="h-2.5 bg-gradient-to-r from-red-500 via-orange-500 to-green-500 rounded-full relative"
//                         initial={{ width: "0%" }}
//                         animate={{ width: `${progress}%` }}
//                         transition={{ ease: "linear" }}
//                     >
//                         {/* Shine effect on progress bar */}
//                         <motion.div
//                             className="absolute inset-0 bg-white/30 rounded-full"
//                             animate={{ x: ["0%", "100%"] }}
//                             transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//                         />
//                     </motion.div>
//                 </div>

//                 <motion.p 
//                     className="text-gray-500 mt-3 text-sm font-medium"
//                     animate={{ opacity: [0.7, 1, 0.7] }}
//                     transition={{ duration: 1, repeat: Infinity }}
//                 >
//                     Loading... {progress}%
//                 </motion.p>

//                 {/* Tagline */}
//                 <motion.p
//                     className="text-xs text-gray-400 mt-4"
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     transition={{ delay: 0.5 }}
//                 >
//                     <i className="fa-solid fa-leaf mr-1 text-green-500"></i>
//                     Quality you can trust • Freshness guaranteed
//                     <i className="fa-solid fa-fish ml-1 text-red-500"></i>
//                 </motion.p>
//             </div>
//         </div>
//     );
// }

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loader() {
    const [progress, setProgress] = useState(0);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => (prev >= 100 ? 100 : prev + 2));
        }, 40);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-white z-[9999]">
            <div className="text-center px-6 w-full max-w-sm">
                {/* Logo Circle with Image */}
                <div className="relative w-32 h-32 mx-auto mb-6">
                    {/* Simple Rotating Ring */}
                    <motion.div
                        className="absolute inset-0 rounded-full border-4 border-gray-200 border-t-red-500"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    
                    {/* Image Circle - Perfect fit with exact positioning */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        {!imageError ? (
                            <div className="w-[120px] h-[120px] rounded-full overflow-hidden shadow-md">
                                <img
                                    src="https://iamfresh.in/resources/assets/frontend/img/banner1.jpg"
                                    alt="iamFRESH"
                                    className="w-full h-full object-cover"
                                    onError={() => setImageError(true)}
                                    loading="eager"
                                />
                            </div>
                        ) : (
                            /* Fallback Text Logo */
                            <div className="w-[120px] h-[120px] rounded-full bg-gradient-to-br from-red-50 to-green-50 flex items-center justify-center">
                                <div className="text-xl font-bold">
                                    <span className="text-red-600">i</span>
                                    <span className="text-gray-800">am</span>
                                    <span className="text-green-600">FRESH</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Simple Text */}
                <h1 className="text-gray-700 text-xl font-medium mb-1">
                    Welcome to
                </h1>
                <h2 className="text-3xl font-bold mb-2">
                    <span className="text-red-600">iam</span>
                    <span className="text-green-600">FRESH</span>
                </h2>
                <p className="text-gray-500 text-sm mb-6">Fresh Meat, Seafood & More</p>

                {/* Simple Progress Bar */}
                {/* <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                    <motion.div
                        className="h-1.5 bg-red-500 rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: `${progress}%` }}
                        transition={{ ease: "linear" }}
                    />
                </div> */}

                {/* Simple Percentage */}
                {/* <p className="text-gray-400 text-xs mt-3">
                    Loading... {progress}%
                </p> */}
            </div>
        </div>
    );
}