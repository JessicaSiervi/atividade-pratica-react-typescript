import { z } from "zod";

export const gastosSchema = z.object({
  descricao: z
    .string()
    .min(3, "Descrição deve ter no mínimo 3 caracteres"),

  valor: z.preprocess(
    (val) => Number(val),
    z.number().positive("O valor não pode ser zero ou negativo")
  ),
});

export type GastosFormData = z.infer<typeof gastosSchema>;