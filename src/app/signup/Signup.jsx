"use client"

import React, {useState} from 'react'
import signupSvg from '../../assests/signup1.svg'
import Image from 'next/image'
import { toast } from 'react-toastify';
import {signUp} from '@/services/userService'
import {useRouter} from "next/navigation"
const Signup = () => {
    const router = useRouter();
     const [data, setdata] = useState({
        name:"",
        email:"",
        password:"",
        about:"",
        profileURL:"https://www.shutterstock.com/image-vector/default-avatar-profile-icon-social-600nw-1677509740.jpg"
     })

    const doSignup = async (event)=>{
           event.preventDefault();
        //    console.log(data)
           if(data.name.trim()==='' || data.name == null){
            toast.warning("Name is required !!",{
                position:"top-center"
            })
            return;
           }
           if(data.email.trim()==='' || data.email == null){
            toast.warning("Email is required !!",{
                position:"top-center"
            })
            return;
           }
           if(data.password.trim()==='' || data.password == null){
            toast.warning("Password is required !!",{
                position:"top-center"
            })
            return;
           }
           if(data.about.trim()==='' || data.about == null){
            toast.warning("About is required !!",{
                position:"top-center"
            })
            return;
           }

            try {
                const result = await signUp(data)
                // console.log(result)
                toast.success("user is register !!!",{
                    position:"top-center"
                })

                router.push("/login")
                setdata({
                     name:"",
                     email:"",
                     password:"",
                     about:"",
                     profileURL:"https://www.shutterstock.com/image-vector/default-avatar-profile-icon-social-600nw-1677509740.jpg"
                        })
            } catch (error) {
                console.log(error);
                toast.error("Signup error" + error.response.data.message,{
                    position:"top-center"
                })
            }
            
           
        }

  return (
    <div className='grid grid-cols-12'>
      <div className="col-span-12 sm:col-span-8 sm:col-start-3 md:col-span-6 md:col-start-4 lg:col-span-4 lg:col-start-5 p-5">
            <div className='py-5'>
             <div className='my-8 flex justify-center m-5'><Image src={signupSvg} style={{width:"40%"}} alt="Signup banner image"></Image></div>
            <h1 className="text-3xl text-center">Signup Here !!!</h1>
            <form action="" onSubmit={doSignup} className='mt-5'>
                {/* name */}
                <div className="mt-3">
                    <label htmlFor="user_name" className="block  text-sm font-medium mb-2">Username</label>
                    <input type="text" id="user_name" className="w-full p-3 rounded-lg bg-gray-800 focus:ring-gray-400-100 " placeholder='Enter here' name="user_name" onChange={(event)=>{ setdata({...data,name:event.target.value}) }} value={data.name} />
                </div>
                {/* email */}
                <div className="mt-3">
                    <label htmlFor="user_email" className="block  text-sm font-medium mb-2">E-mail</label>
                    <input type="email" id="user_email" className="w-full p-3 rounded-lg bg-gray-800 focus:ring-gray-400-100 " placeholder='Enter here' name="user_email" onChange={(event)=>{ setdata({...data,email:event.target.value}) }} value={data.email}/>
                </div>
                {/* password */}
                <div className="mt-3">
                    <label htmlFor="user_password" className="block  text-sm font-medium mb-2">Password</label>
                    <input type="password" id="user_password" className="w-full p-3 rounded-lg bg-gray-800 focus:ring-gray-400-100 " placeholder='Enter here' name="user_password" onChange={(event)=>{ setdata({...data,password:event.target.value}) }} value={data.password}/>
                </div>
                {/* about */}
                <div className="mt-4">
                <label htmlFor="user_about" className="block text-sm font-medium mb-2">About</label>
                     <textarea  id="user_about" placeholder='Enter here'  className="w-full p-3 rounded-lg bg-gray-800 focus:ring-gray-400-100 " rows={5} name="user_about" onChange={(event)=>{ setdata({...data,about:event.target.value}) }} value={data.about} />
                </div>
                <div className="mt-4 flex justify-center space-x-6">
                    <button type='submit' className="bg-green-600 py-2 px-3 rounded-lg hover:bg-green-400"  >Signup</button>
                    <button className="bg-orange-600 py-2 px-3 rounded-lg hover:bg-orange-400" type="Reset" onClick={()=>{ setdata({name:"",email:"",password:"",about:""})}}>Reset</button>
                </div>
            </form>
            </div>
        </div>
    </div>
  )
}

export default Signup
