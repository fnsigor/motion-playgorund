import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

//AnimatePresence serve pra animar coisas que tem renderização condicional

//initial é a animação de apareição do elemento
//animate é animação que acontece quando o elemento ta visivel renderizado na dom
//exit é a animação de "saida"/remoção da dom

//tutorial: https://motion.dev/tutorials/react-exit-animation

export function ExitAnimation() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="flex flex-col w-[100px] h-[160px] relative">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            // An initial state for when the element first appears. - define o estado inicial da animação
            initial={{ opacity: 0, scale: 0, backgroundColor: "red" }}
            //An animate state for its normal visible state.
            animate={{ opacity: 1, scale: 1, backgroundColor: "blue" }}
            //An exit state for how it should animate out before being removed from the DOM by AnimatePresence. - animação que acontece antes do elemento ser removido da DOM
            exit={{ opacity: 0, scale: 0, backgroundColor: "green" }}
            className="w-[100px] h-[100px] rounded-[10px]"
          />
        )}
      </AnimatePresence>
      <button
        className="bg-[#FF5449] rounded-[10px] py-[10px] px-[20px] text-black absolute bottom-0 left-0 right-0"
        onClick={() => setIsVisible(!isVisible)}
      >
        {isVisible ? "Hide" : "Show"}
      </button>
    </div>
  );
}
