// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    api.get("/dashboard").then((res) => setData(res.data.data));
  }, []);

  return (
    <div className="p-6 grid grid-cols-4 gap-4">
      <Card title="Total Tasks" value={data.totalTasks} />
      <Card title="Open" value={data.todoTasks} />
      <Card title="In Progress" value={data.inProgressTasks} />
      <Card title="Done" value={data.doneTasks} />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="p-4 shadow rounded text-center">
      <h3>{title}</h3>
      <p className="text-2xl">{value}</p>
    </div>
  );
}