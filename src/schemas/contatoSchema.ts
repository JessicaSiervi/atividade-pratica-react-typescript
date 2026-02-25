import { z } from "zod";

export const contatoSchema = z.object({
  nomeCompleto: z
    .string()
    .min(3, "Nome deve ter no mínimo 3 caracteres"),

  email: z
    .string()
    .email("E-mail inválido"),

  numero: z
    .string()
    .regex(/^[0-9]+$/, "Telefone deve conter apenas números"),
});

export type ContactFormData = z.infer<typeof contatoSchema>;