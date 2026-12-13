import { useEffect, useState } from "react";
import "../styles/addtask.css";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
import type { MutationResponse, Task, TaskResponse } from "../types";

export default function UpdateTask() {
  const [taskData, setTaskData] = useState<Task | null>(null);
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const { data } = await api.get<TaskResponse>(`/tasks/${id}`);
        if (data.status) setTaskData(data.result);
      } catch (e) {
        console.error(e);
      }
    })();
  }, [id]);

  const handleUpdateTask = async (): Promise<void> => {
    if (!taskData) return;
    try {
      const { data } = await api.put<MutationResponse>("/update-task", taskData);
      if (data.status) navigate("/");
      else alert("Something went wrong");
    } catch {
      alert("Something went wrong");
    }
  };

  if (!taskData) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1>Update Task</h1>
      <label>Title</label>
      <input
        type="text"
        placeholder="Enter task title"
        value={taskData.title}
        onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
      />
      <label>Description</label>
      <textarea
        placeholder="Enter task description"
        value={taskData.description}
        onChange={(e) => setTaskData({ ...taskData, description: e.target.value })}
      />
      <button onClick={handleUpdateTask}>Update Task</button>
    </div>
  );
}