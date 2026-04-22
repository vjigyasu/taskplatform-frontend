// src/pages/TaskDetail.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

export default function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState({});
  const [comments, setComments] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get(`/tasks/${id}`).then((res) => setTask(res.data));
    api.get(`/tasks/${id}/comments`).then((res) => setComments(res.data));
  }, [id]);

  const addComment = async () => {
    await api.post(`/tasks/${id}/comments`, {
      message,
      userId: "YOUR_USER_ID"
    });
    setMessage("");
    const res = await api.get(`/tasks/${id}/comments`);
    setComments(res.data);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl">{task.title}</h2>
      <p>{task.description}</p>

      <h3 className="mt-4">Comments</h3>

      {comments.map((c) => (
        <div key={c.id} className="border p-2 my-2">
          {c.message}
        </div>
      ))}

      <input
        className="border p-2 w-full mt-2"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button className="bg-green-500 text-white p-2 mt-2" onClick={addComment}>
        Add Comment
      </button>
    </div>
  );
}