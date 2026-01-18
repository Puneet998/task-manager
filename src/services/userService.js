import { httpAxios } from "@/helper/httpHelper";

// this function for signup of the user
export async function signUp(user){
       const result = await httpAxios.post("/api/users",user).then((response)=> response.data);
       return result;
}

// this fynction for checking login 
export async function login(loginData) {
       const result  = await httpAxios.post("api/login",loginData).then(response => response.data)
       return result;
}

// find tha data of login user
export async function currentUser(){
       const result = await httpAxios.get("/api/current").then(response => response.data)
       return result
}

// for handle logout
export async function logout(){
       const result = await httpAxios.post("/api/logout").then(response => response.data)
       return result
}

// get the all task of the one logged user
export async function getTasksOfUser(userId){
       const result = await httpAxios.get(`/api/users/${userId}/tasks`).then(response=> response.data)
       // console.log("r",result)
       return result
}
// get the all task of the one logged user
export async function deleteTask(taskId){
       const result = await httpAxios.delete(`/api/tasks/${taskId}`).then(response=> response.data)
       return result
}

