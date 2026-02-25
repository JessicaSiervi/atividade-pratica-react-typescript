import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";


const regrasFormulario = z.object({
    titulo: z.string().min(1, "Título obrigatório."),
    categoria: z.string().min(5, "Mínimo 5 caracteres."),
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

        localStorage.setItem(
            "tarefas",
            JSON.stringify([...tarefas, novaTarefa])
        );
    }


    function removerTarefa(id: string) {
        const tarefasFiltradas = tarefas.filter((tarefa) => tarefa.id !== id);

        setTarefas(tarefasFiltradas);

        localStorage.setItem(
            "tarefas",
            JSON.stringify(tarefasFiltradas)
        );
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
                        className="border border-gray-400 rounded px-2 py-1"
                    />
                    {formulario.formState.errors.titulo && (
                        <span className="text-red-500 text-xs">
                            {formulario.formState.errors.titulo.message}
                        </span>
                    )}
                </div>

                <div className="flex flex-col relative">
                    <label>Categoria:</label>
                    <input
                        {...formulario.register("categoria")}
                        className="border border-gray-400 rounded px-2 py-1"
                    />
                    {formulario.formState.errors.categoria && (
                        <span className="text-red-500 text-xs">
                            {formulario.formState.errors.categoria.message}
                        </span>
                    )}
                </div>

                <div className="flex justify-end gap-4 mt-2">
                    <button
                        type="reset"
                        className="border px-3 py-1 rounded"
                    >
                        Reset
                    </button>

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                        Adicionar
                    </button>
                </div>
            </form>

            {/* 🔹 Lista de tarefas */}
            <div className="mt-6 w-400px">
                {tarefas.length === 0 && (
                    <p className="text-gray-500 text-center">
                        Nenhuma tarefa cadastrada.
                    </p>
                )}

                {tarefas.map((tarefa) => (
                    <div
                        key={tarefa.id}
                        className="border rounded p-3 mb-3 shadow-sm"
                    >
                        <h2 className="font-semibold">{tarefa.titulo}</h2>
                        <p className="text-sm text-gray-600">
                            {tarefa.categoria}
                        </p>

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