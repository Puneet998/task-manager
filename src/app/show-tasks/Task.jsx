"use client";
import UserContext from "@/context/userContext";
// import { deleteTask } from '@/services/userService';
import React, { useContext } from "react";
import { RxCross1 } from "react-icons/rx";

const Task = ({ task, deleteTaskParent }) => {
  const { user } = useContext(UserContext);

  function deleteTask(taskId) {
    deleteTaskParent(taskId);
  }

  let formatDate = (dateString) => {
    const date = new Date(dateString);

    // India timezone ke hisaab se date correct karna
    const indianDate = new Date(date.getTime() + 5.5 * 60 * 60 * 1000);

    const day = indianDate.getDate().toString().padStart(2, "0");
    const month = (indianDate.getMonth() + 1).toString().padStart(2, "0");
    const year = indianDate.getFullYear();

    return `${day}/${month}/${year}`;
  };

  return (
    <div
      className={` shadow-lg mt-2 rounded-md + ${
        task.status == "Completed" ? "bg-green-900" : "bg-gray-800"
      }`}
    >
      <div className="px-5 pt-1 pb-2">
        <div className="flex justify-between ">
          <h1 className="text-2xl font-semibold">{task.title}</h1>
          <span
            onClick={() => {
              deleteTask(task._id);
            }}
            className=" bg-gray-950 hover:bg-gray-900 rounded-full w-9 h-9 flex justify-center cursor-pointer"
          >
            <RxCross1 style={{ marginTop: "8px", cursor: "pointer" }} />
          </span>
        </div>
        <p className="font-normal">{task.content}</p>
        <div className="flex justify-between mt-5 text-sm">
          <p className="text-left italic">
            Status: <span className="font-bold">{task.status}</span>
          </p>
          <p className="text-left italic">
            Date:{" "}
            <span className="font-bold">{formatDate(task.addedDate)}</span>
          </p>
          <p className="text-right italic">
            Author: <span className="font-bold">{user?.name}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
export default Task;
