import React from "react";
import { motion } from "framer-motion";
import Greeting from "./components/Greeting";
import StudentScreen from "./screen/StudentScreen";

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-200 via-white to-blue-200 text-gray-800">
      <motion.div
        className="bg-white/70 backdrop-blur-lg shadow-xl rounded-3xl p-10 text-center border border-gray-300 w-11/12 sm:w-2/3 md:w-1/2"
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h1 className="text-4xl font-extrabold mb-6 text-indigo-600 tracking-tight drop-shadow-sm">
          Kjo është App ✨
        </h1>

        <Greeting />
        <StudentScreen />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-full font-medium shadow-md hover:bg-indigo-700 transition"
        >
          Kliko këtu
        </motion.button>
      </motion.div>

      <footer className="mt-8 text-sm text-gray-500">
        © {new Date().getFullYear()} Aplikacioni im React — Stil modern 💫
      </footer>
    </div>
  );
}

export default App;




