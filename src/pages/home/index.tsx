import { Card } from "../../components/Card";

export function Home() {

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      
      <div className="max-w-5xl mx-auto">
        
        <h1 className="text-3xl font-bold text-center mb-10">
          Portal de Ferramentas
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          
          <Card
            title=" 🧾 TaskMaster"
            description="Gerencie suas tarefas diárias de forma simples."
            path="/todolist"
          />

          <Card
            title=" 📞 ConnectHub"
            description="Cadastre e organize seus contatos."
            path="/cadastro-de-contato"
          />

          <Card
            title=" 💰 MoneyFlow"
            description="Controle suas entradas e saídas financeiras."
            path="/controle-de-gastos"
          />

        </div>
      </div>
    </div>

  );
}