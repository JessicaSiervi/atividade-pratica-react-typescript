import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const regrasFormulario = z.object({
  titulo: z
    .string()
    .min(0, "Título obrigatório.")
    .min(5, "Minímo de 5 caracteres."),
  categoria: z.string().min(1, "Selecione uma categoria válida."),
});

type TaskFormData = z.infer<typeof regrasFormulario>;

interface Task extends TaskFormData {
  id: string;
}

export function TaskMaster() {
  const [tarefas, setTarefas] = useState<Task[]>([]);

  useEffect(() => {
    const tarefasArmazenadas = localStorage.getItem("tarefas");

    if (tarefasArmazenadas === null) {
      return setTarefas([]);
    }

    setTarefas(JSON.parse(tarefasArmazenadas));
  }, []);

  const formulario = useForm<TaskFormData>({
    resolver: zodResolver(regrasFormulario),
  });

  function submeterFormulario(dados: TaskFormData) {
    const novaTarefa: Task = {
      id: crypto.randomUUID(),
      ...dados,
    };

    setTarefas((oldState) => [...oldState, novaTarefa]);

    formulario.reset();

    localStorage.setItem("tarefas", JSON.stringify([...tarefas, novaTarefa]));
  }

  function removerTarefa(id: string) {
    const tarefasFiltradas = tarefas.filter((tarefa) => tarefa.id !== id);

    setTarefas(tarefasFiltradas);

    localStorage.setItem("tarefas", JSON.stringify(tarefasFiltradas));
  }

  return (
    <div className="flex flex-col items-center mt-6">
      <h1 className="text-2xl font-bold mb-4">TaskMaster</h1>

      <form
        onSubmit={formulario.handleSubmit(submeterFormulario)}
        className="flex flex-col gap-4 w-400px"
      >
        <div className="flex flex-col relative">
          <label>Título:</label>
          <input
            {...formulario.register("titulo")}
            className="border border-black-500 rounded px-2 py-1"
          />
          {formulario.formState.errors.titulo && (
            <span className="text-red-500 text-xs">
              {formulario.formState.errors.titulo.message}
            </span>
          )}
        </div>

        <div className="flex flex-col relative">
          <label>Categoria:</label>

          <select
            {...formulario.register("categoria")}
            className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Selecione uma categoria</option>
            <option value="Trabalho">Trabalho</option>
            <option value="Pessoal">Pessoal</option>
            <option value="Urgente">Urgente</option>
          </select>

          {formulario.formState.errors.categoria && (
            <span className="text-red-500 text-xs">
              {formulario.formState.errors.categoria.message}
            </span>
          )}
        </div>

        <div className="flex justify-end gap-4 mt-2">
          <button type="reset" className="border px-3 py-1 rounded">
            Reset
          </button>

          <button
            type="submit"
            className="bg-amber-500 text-white px-3 py-1 rounded"
          >
            Adicionar tarefa
          </button>
        </div>
      </form>

      <div className="mt-6 w-400px">
        {tarefas.map((tarefa) => (
          <div key={tarefa.id} className="border rounded p-4 mb-4 border-blac">
            <h2 className="font-semibold">{tarefa.titulo}</h2>
            <p className="text-sm text-black-500">{tarefa.categoria}</p>

            <button
              onClick={() => removerTarefa(tarefa.id)}
              className="text-red-500 text-sm mt-2"
            >
              Remover
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
