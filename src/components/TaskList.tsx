import { Fragment, useEffect, useState, type ChangeEvent } from "react";
import "../styles/list.css";
import { Link } from "react-router-dom";
import api from "../api";
import type { MutationResponse, Task, TaskListResponse } from "../types";

export default function TaskList() {
  const [taskData, setTaskData] = useState<Task[]>([]);
  const [selectedTask, setSelectedTask] = useState<string[]>([]);

  const getListData = async (): Promise<void> => {
    try {
      const { data } = await api.get<TaskListResponse>("/tasks");
      if (data.status) setTaskData(data.result);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    getListData();
  }, []);

  const handleDelete = async (id: string): Promise<void> => {
    try {
      const { data } = await api.delete<MutationResponse>(`/delete/${id}`);
      if (data.status) getListData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteAll = async (): Promise<void> => {
    try {
      const { data } = await api.delete<MutationResponse>("/delete-multiple", {
        data: selectedTask,
      });
      if (data.status) {
        setSelectedTask([]);
        getListData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const selectAll = (e: ChangeEvent<HTMLInputElement>): void => {
    setSelectedTask(e.target.checked ? taskData.map((t) => t._id) : []);
  };

  const selectTask = (id: string): void => {
    setSelectedTask((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <h1>To Do List</h1>
      <button className="delete-all-item" onClick={handleDeleteAll}>
        Delete Selected
      </button>
      <ul className="task-list">
        <li className="list-header">
          <input type="checkbox" onChange={selectAll} />
        </li>
        <li className="list-header">S No.</li>
        <li className="list-header">Title</li>
        <li className="list-header">Description</li>
        <li className="action-header">Action</li>

        {taskData.map((el, index) => (
          <Fragment key={el._id}>
            <li className="list-item">
              <input
                type="checkbox"
                checked={selectedTask.includes(el._id)}
                onChange={() => selectTask(el._id)}
              />
            </li>
            <li className="list-item">{index + 1}</li>
            <li className="list-item">{el.title}</li>
            <li className="list-item">{el.description}</li>
            <li className="action-item">
              <button className="delete-item" onClick={() => handleDelete(el._id)}>
                Delete
              </button>
              <Link
                className="delete-item"
                style={{ backgroundColor: "blueviolet" }}
                to={"/update-task/" + el._id}
              >
                Update
              </Link>
            </li>
          </Fragment>
        ))}
      </ul>
    </div>
  );
}