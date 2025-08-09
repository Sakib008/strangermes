'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import Link from "next/link"
import { useSession, signIn, signOut } from "next-auth/react"
import { useEffect, useState } from "react"
import {useDebounceValue} from 'usehooks-ts';
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import { signUpSchema } from "@/schemas/signUpSchema"
import axios,{AxiosError} from "axios";
import { ApiResponse } from "@/types/ApiResponse"
import { Axis3D } from "lucide-react"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"


const Page = () => {
  const [username,setUsername] = useState('');
  const [usernameMessage,setUsernameMessage] = useState('')
  const [isCheckingUsername,setIsCheckingUsername] = useState(false);
  const [isSubmitting,setIsSubmitting] = useState(false)
  const debouncedUsername = useDebounceValue(username,300)
  const {toast} = useToast();
  const router = useRouter();

  // zod implementation
  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues : {
      username : '',
      email :"",
      password : ''
    }
  })

  useEffect(()=>{
    const checkUsernameUnique = async()=>{
      if(debouncedUsername){
        setIsCheckingUsername(true)
        setUsernameMessage('')
        try {
          const response = await axios.get(`/api/check-username-unique?username=${debouncedUsername}`)
          setUsernameMessage(response.data.message)
        } catch (error) {
          const axiosError = error as AxiosError<ApiResponse>;
          setUsernameMessage(axiosError.response?.data.message ?? "Error Checking Username")
        }finally{
          setIsCheckingUsername(false)
        }
      }
    }
    checkUsernameUnique()
  },[debouncedUsername])

  const onSubmit = async(data: z.infer<typeof signUpSchema>) =>{
    setIsSubmitting(true)
    try {
      const response = await axios.post<ApiResponse>(`/api/sign-up`,data) // Print the data
      console.log("Response of signin page : ", response)
      toast({
        title : "success",
        description : response.data.message
      })
      router.replace(`/verify/${username}`)
      setIsSubmitting(false)
    } catch (error) {
      console.error("Error in Signup of User", error)
      const axiosError = error as AxiosError<ApiResponse>;
      let errorMessage = axiosError.response?.data.message
      toast({
        title : 'Signup Failed',
        description : errorMessage,
        variant : "destructive"
      })
      
    }

  }
  return (
    <div className="flex justify-center items-center bg-gray-100 min-h-screen">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Join Stranger Message
          </h1>
          <p className="mb-4">Sign up for anonymous messages</p>
        </div>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
    control={form.control}
    name="username"
    render={({field}) => (
      <FormItem>
        <FormLabel />
        <FormControl>
          <input type="text" placeholder="type username" {...field} onChange={e=>{
            field.onChange(e)
            setUsername(e.target.value)
          }}  />
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
        </form>
      </Form>
    
    </div>
  )
}

export default Page