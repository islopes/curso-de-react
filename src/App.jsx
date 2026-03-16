import AddTasK from "./components/AddTask";
import TasKs from "./components/Tasks";
import { useEffect, useState } from "react";
import { v4 } from "uuid";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [
      {
        id: 1,
        title: "Estudar programação",
        description: "Estudar React e JavaScript",
        isCompleted: false,
      },
      {
        id: 2,
        title: "Fazer exercícios",
        description: "Fazer exercícios de lógica de programação",
        isCompleted: false,
      },
      {
        id: 3,
        title: "Ler um livro",
        description: "Ler um livro de desenvolvimento pessoal",
        isCompleted: false,
      },
    ],
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    async function fetchTasks() {
      // Chamar a API

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
        {
          method: "GET",
        },
      );

      // Pegar os dados que ela retorna
      const data = await response.json();

      //  Armazenar esses dados no state

      setTasks(data);
    }
    fetchTasks();
  }, []);

  // Função para atualizar o estado das tarefas
  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      // Preciso atualizar essa tarefa
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      // Não preciso atualizar essa tarefa
      return task;
    });
    setTasks(newTasks);
  }

  // função para excluir a tarefa
  function ClickButton(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: v4(),
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4 ">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          {" "}
          Gerenciador de tarefas
        </h1>

        <AddTasK onAddTaskSubmit={onAddTaskSubmit} />
        <TasKs
          tasks={tasks}
          onTaskClick={onTaskClick}
          ClickButton={ClickButton}
        />
      </div>
    </div>
  );
}

export default App;
