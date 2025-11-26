import { motion } from "motion/react";
import type { ReactNode } from "react";
/*

type: "spring":
Define o tipo de transição como "spring" (mola). Isso cria um movimento orgânico, como se o elemento fosse uma mola sendo esticada e soltada.
Outras opções comuns incluem "tween" (transição suave com duração fixa), "inertia" (movimento com inércia) ou "keyframes" (animação frame a frame).
No seu código, isso faz com que o botão "quique" levemente ao hover ou tap, em vez de mover rigidamente.
stiffness: 400:
Controla a rigidez da mola. Valores mais altos (como 400) fazem a animação ser mais rápida e "dura", com menos oscilação – o elemento retorna à posição original mais abruptamente.
Valores baixos (ex: 100) criam uma mola mais "moles", com mais balanço e oscilação.
Padrão da Motion: 100. No seu caso, 400 dá uma resposta rápida e responsiva, ideal para botões interativos.
damping: 17:
Controla o amortecimento (fricção) da mola, que reduz as oscilações. Um valor mais alto (como 17) faz o movimento parar mais rápido, evitando balanços excessivos.
Valores baixos criam mais "rebote" (como uma bola quicando várias vezes). Valores altos (ex: 50+) tornam o movimento mais suave e sem oscilação.
Padrão da Motion: 10. Aqui, 17 equilibra elasticidade com estabilidade, fazendo o botão se sentir "snappy" sem exageros.


*/

export const AnimatedButton = ({ children }: { children: ReactNode }) => {
  return (
    <motion.button
      whileHover={{
        scale: 1.2,
        rotate: 5,
        backgroundColor: "#2BB95D",
        transition: { duration: 0.2 },
      }}
      whileTap={{
        scale: 0.8,
        rotate: -5,
        backgroundColor: "#1A7A3E",
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 17,
      }}
      whileFocus={{
        outline: "dashed #000",
        backgroundColor: "red",
        transition: { duration: 5 },
      }}
      onHoverStart={() => console.log("hover started!")}
      className="bg-purple-600 p-4 rounded-2xl cursor-pointer"
    >
      {children}
    </motion.button>
  );
};
