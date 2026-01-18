"use client"
import React, { useState } from 'react'

import loginSvg from "../../assests/login.svg"

import Image from 'next/image';
import { addTask } from '@/services/taskService';

import { toast } from 'react-toastify';



const AddTask = () => {

  const [task, setTask] = useState({
    title: "",
    content: "",
    status: "none",
    userId: " "
  })
  

  const handleAddTask=async (event)=>{
            event.preventDefault();
            // console.log(task)

            try {
                const result =await addTask(task);
                // console.log(result)
                toast.success("Your task is added",{
                  position:"top-center"
                })
                setTask({
              title: "",
              content: "",
              status: "none",
            })
            } catch (error) {
                // console.log(error)
                toast.error("Task not added !!",{
                  position:"top-center"
                })
            }
  }
  return (
    <div className="grid grid-cols-12 mt-4 justify-center">
      <div className="col-span-12 sm:col-span-8 sm:col-start-3 md:col-span-6 md:col-start-4 lg:col-span-4 lg:col-start-5 p-5">

        <div className='my-8 flex justify-center m-5'><Image src={loginSvg} style={{width:"40%"}} alt="login banner image"></Image></div>
        <h1 className="text-3xl text-center">Add Task component !!!</h1>
        <form onSubmit={(handleAddTask)}>
          {/* task title */}
          <div className="mt-4">
            <label htmlFor="task_title" className="block  text-sm font-medium mb-2">Title</label>
            <input type="text" name='task_title' onChange={(event)=>{ setTask({...task,title:event.target.value})}} value={task.title} className="w-full p-3 rounded-lg bg-gray-800 focus:ring-gray-400-100 " id="task_title" />
          </div>
          {/* task content */}
          <div className="mt-4">
            <label htmlFor="task_content" className="block text-sm font-medium mb-2">Content</label>
            <textarea name="task_content" onChange={(event)=>{ setTask({...task,content:event.target.value})}} value={task.content} className="w-full p-3 rounded-lg bg-gray-800 focus:ring-gray-400-100 " id="task_content" rows={5} />
          </div>
          {/* task status */}
          <div className="mt-4">
            <label htmlFor="task_status" className="block text-sm font-medium mb-2">Status</label>
            <select id="task_status" name="task_status" onChange={(event)=>{ setTask({...task,status:event.target.value})}} value={task.status} className="w-full p-3 rounded-lg bg-gray-800 focus:ring-gray-400-100 ">
              <option value="none"  disabled>----Select Status----</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          {/* task button */}
          <div className="mt-4 flex justify-center space-x-6">
            <button type='submit' className="bg-blue-600 py-2 px-3 rounded-lg hover:bg-blue-800"  >Add Task</button>
            <button type='button' onClick={() => setTask({title: "",content: "",status: "none",userId: "68f8da331ecae9f13aec147e"})} className="bg-red-600 py-2 px-3 rounded-lg hover:bg-red-800">Clear</button>
          </div>

        </form>
      </div>
    </div>
  )
}
export default AddTask;




