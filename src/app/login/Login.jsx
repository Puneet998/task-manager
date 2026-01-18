"use client"

import React, { useContext, useState } from 'react'

import signupSvg from "../../assests/signup2.svg"
import Image from 'next/image'
import { toast } from 'react-toastify'
import { login } from '@/services/userService'
import { useRouter } from "next/navigation"; //for redirect one to other page
import UserContext from '@/context/userContext'

const Login = () => {
  const router = useRouter();
  const context= useContext(UserContext);
  const [loginData, setLoginData] = useState({
    email:"",
    password:""
  })

  const loginFormSubmitted = async(event)=>{
    event.preventDefault();
    // console.log(loginData)
    if(loginData.email.trim() === "" || loginData.password.trim()===""){
         toast.info("Invalid Data",{
          position:"top-center"
         })
         return;
    }
    // valid data
    // Login
    try {
      const result =  await login(loginData)
      toast.success(result.message,{
        position:"top-center"
      })
      // redirect
       context.setUser(result.user)
      router.push("/profile/user")
      // setLoginData({email:"",password:""})
// redirect
    } catch (error) {
      // console.log(error)
      toast.error(error.response.data.message,{
        position:"top-center"
      })
    }


  }

  return (
    <div className='grid grid-cols-12'>
      <div className="col-span-12 sm:col-span-8 sm:col-start-3 md:col-span-6 md:col-start-4 lg:col-span-4 lg:col-start-5 p-5">
        <div className='py-5'>
          <div className='my-8 flex justify-center m-5'><Image src={signupSvg} style={{width:"40%"}} alt="Signup banner image"></Image></div>  
            <h1 className="text-3xl text-center">Login Here !!!</h1>
          <form action="" onSubmit={loginFormSubmitted}  className='mt-5'>
                {/* email */}
                <div className="mt-3">
                    <label htmlFor="user_email" className="block  text-sm font-medium mb-2">E-mail</label>
                    <input type="email" id="user_email" className="w-full p-3 rounded-lg bg-gray-800 focus:ring-gray-400-100 " name='user_email' placeholder='Enter here' value={loginData.email} onChange={(event)=>{setLoginData({...loginData,email:event.target.value})}} />
                </div>
                {/* password */}
                <div className="mt-3">
                    <label htmlFor="user_password" className="block  text-sm font-medium mb-2">Password</label>
                    <input type="password" id="user_password" className="w-full p-3 rounded-lg bg-gray-800 focus:ring-gray-400-100 " name='user_password' placeholder='Enter here' value={loginData.password} onChange={(event)=>{setLoginData({...loginData,password:event.target.value})}} />
                </div>
                <div className="mt-4 flex justify-center space-x-6">
                    <button type='submit' className="bg-green-600 py-2 px-3 rounded-lg hover:bg-green-400"  >Login</button>
                    <button className="bg-orange-600 py-2 px-3 rounded-lg hover:bg-orange-400" type="Reset" onClick={()=>{setLoginData({email:"",password:""})}} >Reset</button>
                </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
