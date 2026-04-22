// src/pages/TaskList.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/tasks?page=0&size=5&sortBy=dueDate")
      .then((res) => setTasks(res.data.content));
  }, []);

  return (
    <div className="p-6">
      <h2 className="mb-4 text-xl">Tasks</h2>

      <table className="w-full border">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((t) => (
            <tr
              key={t.id}
              className="cursor-pointer"
              onClick={() => navigate(`/tasks/${t.id}`)}
            >
              <td>{t.title}</td>
              <td>{t.status}</td>
              <td>{t.priority}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}