import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export const ActionsContainer = () => {
  const [showButtons, setShowButtons] = useState(false);

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{
          scale: 0.95,
        }}
        className="bg-amber-300 rounded-2xl p-4 text-black cursor-pointer w-40"
        onClick={() => setShowButtons((prev) => !prev)}
      >
        {showButtons ? "esconder" : "exibir"} items
      </motion.button>

      <AnimatePresence>
        {showButtons && (
          <motion.div
            className="absolute -bottom-10 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <p>items</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
