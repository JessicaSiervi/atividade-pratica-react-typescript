import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { gastosSchema } from "../../schemas/gastosSchema";
import type { GastosFormData } from "../../schemas/gastosSchema";

interface Transacao extends GastosFormData {
  id: string;
}

export function ControleDeGastos() {
  const [transactions, setTransactions] = useState<Transacao[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(gastosSchema),
  });

  useEffect(() => {
    const stored = localStorage.getItem("transactions");
    if (stored) {
      setTransactions(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  function onSubmit(data: GastosFormData) {
    const newTransaction: Transacao = {
      id: crypto.randomUUID(),
      descricao: data.descricao,
      valor: data.valor,
    };

    setTransactions((prev) => [...prev, newTransaction]);
    reset();
  }

  function removeTransaction(id: string) {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  }

  const totalBalance = transactions.reduce((acc, item) => acc + item.valor, 0);

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">MoneyFlow</h1>

      <div className="bg-gray-200 p-4 rounded-xl shadow-md">
        <h2 className="text-lg font-semibold">
          Saldo Total: R$ {totalBalance.toFixed(2)}
        </h2>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-xl shadow-md space-y-4"
      >
        <div>
          <input
            {...register("descricao")}
            placeholder="Descrição"
            className="w-full border p-2 rounded-lg"
          />
          {errors.descricao && (
            <p className="text-red-500 text-sm">{errors.descricao.message}</p>
          )}
        </div>

        <div>
          <input
            type="number"
            step="0.01"
            {...register("valor")}
            className="w-full border p-2 rounded-lg"
          />
          {errors.valor && (
            <p className="text-red-500 text-sm">{errors.valor.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Adicionar
        </button>
      </form>

      <div className="space-y-4">
        {transactions.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-xl shadow-md flex justify-between"
          >
            <div>
              <p className="font-semibold">{item.descricao}</p>
              <p className="text-sm text-gray-600">
                R$ {item.valor.toFixed(2)}
              </p>
            </div>

            <button
              onClick={() => removeTransaction(item.id)}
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
