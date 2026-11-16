import { Fragment, useEffect, useState } from "react";
import "../styles/list.css";
import { Link } from "react-router-dom";

export default function TaskList() {
  const [taskData, setTaskData] = useState([]);
  const [selectedTask, setSelectedTask] = useState([]);

  useEffect(() => {
    getListData();
  }, []);

  const getListData = async () => {
    const res = await fetch("http://localhost:3200/tasks", {
      credentials: "include",
    });
    const list = await res.json();
    console.log(list.result);

    if (list.status) {
      setTaskData(list?.result);
    }
  };

  const handleDelete = async (id) => {
    let item = await fetch(`http://localhost:3200/delete/${id}`, {
      method: "delete",
      credentials: "include",
    });
    item = await item.json();
    console.log(item);

    if (item.status) {
      console.log("Success");
      getListData();
    } else {
      console.log("Failure");
    }
  };

  const handleDeleteAll = async (id) => {
    let item = await fetch(`http://localhost:3200/delete-multiple`, {
      method: "delete",
      credentials: "include",
      body: JSON.stringify(selectedTask),
      headers: {
        "Content-Type": "Application/json",
      },
    });
    item = await item.json();
    console.log(item);

    if (item.status) {
      console.log("Success");
      getListData();
    } else {
      console.log("Failure");
    }
  };

  const selectAll = (e) => {
    if (e.target.checked) {
      let items = taskData.map((e) => e._id);
      console.log(items);
      setSelectedTask(items);
    } else {
      setSelectedTask([]);
    }
  };

  const selectTask = (id) => {
    if (selectedTask.includes(id)) {
      let items = selectedTask.filter((item) => item !== id);
      setSelectedTask(items);
    } else {
      setSelectedTask([...selectedTask, id]);
    }
  };

  return (
    <di>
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

        {taskData.map((el, index) => {
          return (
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
                <button
                  className="delete-item"
                  onClick={() => handleDelete(el._id)}
                >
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
          );
        })}
      </ul>
    </di>
  );
}
