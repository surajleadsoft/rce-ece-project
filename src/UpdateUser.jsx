import { useForm } from 'react-hook-form';
import './style.css';
import axios from 'axios';
import { useEffect } from 'react';

export default function UpdateUser({updateId,setStatus}){

    const {register,handleSubmit,setValue} = useForm()

    const onFormSubmit=async(data)=>{
        const res = await axios.put(`http://localhost:5555/user/update/${updateId}`,data)
        const resData = res.data
        if(resData.success){
            setStatus('view')
        }
    }

    const getUser=async()=>{
        const res = await axios.get(`http://localhost:5555/user/get-user/${updateId}`)
        const resData = res.data
        if(resData.success){
            let user = resData.data
            setValue('fullName',user.fullName)
            setValue('emailAddress',user.emailAddress)
            setValue('mobileNo',user.mobileNo)
            setValue('DOB',new Date(user.DOB).toLocaleDateString())
            setValue('age',user.age)
        }
    }

    useEffect(()=>{
        getUser()
    },[])

    return(
        <>
             <form className='add-user' onSubmit={handleSubmit(onFormSubmit)}>
                <h2>update user</h2>
                <input {...register('fullName')} type='text' placeholder='Fullname'/>
                <input {...register('emailAddress')} type='email' placeholder='Email Address'/>
                <input {...register('mobileNo')} type='Number' placeholder='Mobile No'/>
                <input {...register('DOB')} type='date'/>
                <input {...register('age')} type='number' placeholder='Age'/>
                
                <button type='submit'>Update User</button>
            </form>
        </>
    )
}