import { useState } from "react";
import "../styles/addtask.css";
import { useNavigate } from "react-router-dom";
import api from "../api";
import type { MutationResponse, NewTask } from "../types";

export default function AddTask() {
  const [taskData, setTaskData] = useState<NewTask>({ title: "", description: "" });
  const navigate = useNavigate();

  const handleAddTask = async (): Promise<void> => {
    try {
      const { data } = await api.post<MutationResponse>("/add-task", taskData);
      if (data.status) navigate("/");
      else alert("Something went wrong");
    } catch {
      alert("Something went wrong");
    }
  };

  return (
    <div className="container">
      <h1>Add Task</h1>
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
      <button onClick={handleAddTask}>Add New Task</button>
    </div>
  );
}