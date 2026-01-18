"use client"

import UserContext from '@/context/userContext';
import { deleteTask, getTasksOfUser } from '@/services/userService'
import React, { useContext, useEffect, useState } from 'react'
import Task from './Task';
import { toast } from 'react-toastify';

const ShowTask = () => {
    const [tasks, setTasks] = useState([]);
    const context = useContext(UserContext)

    async function loadTask(userId) {
        try {
            const tasks = await getTasksOfUser(userId)
            setTasks([...tasks].reverse())
            // console.log("tasks of list", tasks)
        } catch (error) {
            // console.log(error)
        }
    }
    useEffect(() => {
        if (context.user) {
            loadTask(context.user._id)
        }
    }, [context.user])


    async function deleteTaskParent(tasksId){
            try {
                   
                const result = await deleteTask(tasksId)
                // console.log(result)
                // console.log("tasks",tasks)
                const newTasks = tasks.filter(item => item._id!=tasksId)
                setTasks(newTasks)

                toast.success(result.message,{
                    position:"top-center"
                })


                
            } catch (error) {
                // console.log(error)
                toast.error("Error in deleting tasks !!",{
                    position:"top-center"
                })
            }
    }

    return (
        <div className='grid grid-cols-12 mt-3 mb-5'>
            <div className='col-span-6 col-start-4'>

                <h1 className='text-3xl mb-3 text-center'>Your Task ({tasks.length})</h1>
                {tasks.length > 0 ? (
                    tasks.map((task) => (
                        <Task task={task} key={task._id} deleteTaskParent={deleteTaskParent} />
                    ))
                ) : (
                    <p className="text-center text-gray-500 mt-4">No tasks found</p>
                )}


            </div>
        </div>
    )
}

export default ShowTask
