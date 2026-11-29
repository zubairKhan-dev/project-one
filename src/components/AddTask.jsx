import { useState } from "react";
import "../styles/addtask.css";
import { useNavigate } from "react-router-dom";

export default function AddTask() {
  const [taskData, setTaskData] = useState();
  const navigate = useNavigate();

  const handleAddTask = async () => {
    console.log(taskData);
    const result = await fetch("http://localhost:3200/add-task", {
      method: "POST",
      credentials: "include",
      body: JSON.stringify(taskData),
      headers: {
        "Content-Type": "Application/Json",
      },
    });

    const finalResult = await result.json();
    console.log(finalResult, 'finalResult')
    if (finalResult.status) {
      navigate("/");
    } else {
      alert("Somethibng went wrong");
    }
    console.log(finalResult);
  };

  return (
    <div className="container">
      <h1>Add Task</h1>
      <label>Title</label>
      <input
        type="text"
        name="title"
        placeholder="Enter task title"
        onChange={(e) => {
          setTaskData({
            ...taskData,
            title: e.target.value,
          });
        }}
      />
      <label>Description</label>
      <textarea
        name="description"
        placeholder="Enter task description"
        onChange={(e) => {
          setTaskData({
            ...taskData,
            description: e.target.value,
          });
        }}
      />
      <button onClick={handleAddTask}>Add New Task</button>
    </div>
  );
}
