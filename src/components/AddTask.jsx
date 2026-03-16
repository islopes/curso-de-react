import { useState } from "react";

function AddTask({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col gap-1">
      <input
        type="text"
        placeholder="Digite tarefa"
        className="border border-slate-200 outline-offset-0 px-4 py-2 rounded-md w-full"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      ></input>

      <input
        type="text"
        placeholder="Digite a descrição da tarefa"
        className="border border-slate-200 outline-offset-0 px-4 py-2 rounded-md w-full"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      ></input>

      <button
        onClick={() => {
          if (!title.trim() || !description.trim()) {
            alert("Preencha os campos de título e descrição");
            return;
          }
          onAddTaskSubmit(title, description);
          setTitle("");
          setDescription("");
        }}
        className="bg-slate-700 p-2 rounded-md ml-2 text-white"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;
