import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contatoSchema } from "../../schemas/contatoSchema";
import type { ContactFormData } from "../../schemas/contatoSchema";

interface Contact extends ContactFormData {
  id: string;
}

export function CadastrodeContato() {
  const [contacts, setContacts] = useState<Contact[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contatoSchema),
  });

  useEffect(() => {
    const stored = localStorage.getItem("contacts");
    if (stored) {
      setContacts(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  function onSubmit(data: ContactFormData) {
    const newContact: Contact = {
      id: crypto.randomUUID(),
      ...data,
    };

    setContacts((prev) => [...prev, newContact]);
    reset();
  }

  function removeContact(id: string) {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">ConnectHub</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-xl shadow-md space-y-4"
      >
        <div>
          <input
            {...register("nomeCompleto")}
            placeholder="Nome completo"
            className="w-full border p-2 rounded-lg"
          />
          {errors.nomeCompleto && (
            <p className="text-red-500 text-sm">
              {errors.nomeCompleto.message}
            </p>
          )}
        </div>

        <div>
          <input
            {...register("email")}
            placeholder="E-mail"
            className="w-full border p-2 rounded-lg"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        <div>
          <input
            {...register("numero")}
            placeholder="Telefone"
            className="w-full border p-2 rounded-lg"
          />
          {errors.numero && (
            <p className="text-red-500 text-sm">{errors.numero.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Cadastrar
        </button>
      </form>

      <div className="space-y-4">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className="bg-white p-4 rounded-xl shadow-md flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{contact.nomeCompleto}</p>
              <p className="text-sm text-gray-600">{contact.email}</p>
              <p className="text-sm text-gray-600">{contact.numero}</p>
            </div>

            <button
              onClick={() => removeContact(contact.id)}
              className="text-red-500 hover:text-red-700"
            >
              Remover
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
