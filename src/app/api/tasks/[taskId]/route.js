import { connectDb } from "@/helper/db";
import { getResponseMessage } from "@/helper/responseMessage";
import { Task } from "@/models/task";
import { NextResponse } from "next/server";

connectDb();

//api/tasks/[taskId]
export async function GET(request, { params }) {
        const { taskId } = await params;
        try {
                        await connectDb();
                
                const task = await Task.findById(taskId);
                if(!task)
                {
                        return getResponseMessage("user not found",404,false)
                }
                return NextResponse.json(task)
        } catch (error) {
                return getResponseMessage("Error in getting task !!", 404, false)
        }
}


// updated value 
export async function PUT(request, { params }) {
        const { taskId } = await params;
        try {
                await connectDb();
                const { title, content, status } = await request.json();
                let task = await Task.findById(taskId);
                if(!task)
                {
                        return getResponseMessage("user not found",404,false)
                }
                task.title = title;
                task.content = content;
                task.status = status;
                const updatedTask = await task.save();
                return NextResponse.json(updatedTask);
        } catch (error) {
                // console.log(error)
                return getResponseMessage("Error in updating task", 500, false)
        }
}

// Delete data 
export async function DELETE(request, { params }) {
       try {
                  await connectDb();   
                  const { taskId } =await params;
                  await Task.deleteOne({
                        _id:taskId,
                  });

                  return getResponseMessage("Task Deleted !!",200,true)
       } catch (error) {
                //   console.log(error)
                  return getResponseMessage("Error in deleting task",500,false)
       }
}