import { useEffect, useState } from "react";
import "../styles/addtask.css";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateTask() {
  const [taskData, setTaskData] = useState();
  const navigate = useNavigate();

  const handleUpdateTask = async () => {
    const result = await fetch("http://localhost:3200/update-task", {
      method: "PUT",
      credentials: "include",
      body: JSON.stringify(taskData),
      headers: {
        "Content-Type": "Application/Json",
      },
    });

    const finalResult = await result.json();
    if (finalResult.success) {
      navigate("/");
    } else {
      alert("something went wrong");
    }
    // console.log(finalResult);
  };

  const { id } = useParams();

  const getTaskDetail = async () => {
    console.log(id, "sjkhdkjahsdhaskjdh");
    let task = await fetch("http://localhost:3200/tasks/" + id);
    task = await task.json();
    console.log(task);

    if (task.status) {
      setTaskData(task?.result);
    } else {
      console.error("Error");
    }
  };

  useEffect(() => {
    getTaskDetail();
  }, [id]);

  return (
    <div className="container">
      <h1>Update Task</h1>
      <label>Title</label>
      <input
        type="text"
        name="title"
        value={taskData?.title}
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
        value={taskData?.description}
        placeholder="Enter task description"
        onChange={(e) => {
          setTaskData({
            ...taskData,
            description: e.target.value,
          });
        }}
      />
      <button onClick={handleUpdateTask}>Update Task</button>
    </div>
  );
}
