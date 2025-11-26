import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { motion } from "motion/react";

const formSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(8, "A senha deve ter no mínimo 8 caracteres"),
});

type FormData = z.infer<typeof formSchema>;

export const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormData) => {
    console.log("Dados do formulário:", data);
  };

  const shakeAnimation = {
    x: [0, -10, 10, -10, 10, 0],
    transition: {
      duration: 0.4,
    },
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <motion.div
        className="space-y-2 w-sm"
        //animate é a animação que acontece quando o elemento ta visivel e renderizado na dom
        //nao teve necessodade de initial ou exit pq o elemento ja ta renderizado, entao nao precisa de animações de entrada ou saida
        animate={errors.email ? shakeAnimation : {}}
      >
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-100"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
        {errors.email && (
          <span className="text-red-500 text-sm block">
            {errors.email.message}
          </span>
        )}
      </motion.div>

      <motion.div
        className="space-y-2 w-sm"
        animate={errors.password ? shakeAnimation : {}}
      >
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-100"
        >
          Senha
        </label>
        <input
          id="password"
          type="password"
          {...register("password")}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
        {errors.password && (
          <span className="text-red-500 text-sm block">
            {errors.password.message}
          </span>
        )}
      </motion.div>

      <motion.button
        whileTap={{
          scale: 1.1,
        }}
        type="submit"
        className="cursor-pointer w-sm px-4 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
      >
        Enviar
      </motion.button>
    </form>
  );
};
