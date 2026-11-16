import { useState } from "react";
import NavBar from "./components/NavBar";
import { Route, Routes } from "react-router-dom";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import UpdateTask from "./components/UpdateTask";
import Signup from "./components/SignUp";
import Login from "./components/Login";
import { Protected } from "./components/Protected";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route
          path={"/"}
          element={
            <Protected>
              <TaskList />
            </Protected>
          }
        />
        <Route
          path={"/add-task"}
          element={
            <Protected>
              <AddTask />
            </Protected>
          }
        />
        <Route
          path={"/update-task/:id"}
          element={
            <Protected>
              <UpdateTask />
            </Protected>
          }
        />
        <Route path={"/signup"} element={<Signup />} />
        <Route path={"/login"} element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
