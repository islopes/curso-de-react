import { ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Tasks({ tasks, onTaskClick, ClickButton }) {
  const navigate = useNavigate();

  function onSeeDetailsClick(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/tasks?${query.toString()}`);
  }
  return (
    <ul className="space-y-4 p-6 bg-[#fcfcfc] rounded-md shadow">
      {tasks.map((task) => (
        <li key={task.id} className="flex gap 2">
          <button
            onClick={() => onTaskClick(task.id)}
            className={`bg-[#94a7b6] text-left w-full text-white p-2 rounded-md ${task.isCompleted && "line-through"}`}
          >
            {task.title}
          </button>
          <button
            onClick={() => onSeeDetailsClick(task)}
            className="bg-slate-400 p-2 rounded-md ml-2 text-white"
          >
            <ChevronRightIcon />
          </button>

          <button
            onClick={() => ClickButton(task.id)}
            className="bg-slate-400 p-2 rounded-md ml-2 text-white"
          >
            <TrashIcon />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
