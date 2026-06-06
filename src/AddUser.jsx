import { useForm } from 'react-hook-form';
import './style.css';
import { useState } from 'react';
import axios from 'axios';

export default function AddUser(){

    const  { register,handleSubmit,setValue } = useForm()
    const [response,setReponse] = useState({})

    const onAddUser=async(data)=>{
        const res = await axios.post('http://localhost:5555/user/add-user',data)
        setReponse(res.data)
        setTimeout(() => {
            setReponse({})
            setValue('fullName','')
            setValue('emailAddress','')
            setValue('mobileNo','')
            setValue('DOB','')
            setValue('age','')
        }, 2000);
    }

    return(
        <>
            <form className='add-user' onSubmit={handleSubmit(onAddUser)}>
                <h2>add user</h2>
                <input {...register('fullName')} type='text' placeholder='Fullname'/>
                <input {...register('emailAddress')} type='email' placeholder='Email Address'/>
                <input {...register('mobileNo')} type='Number' placeholder='Mobile No'/>
                <input {...register('DOB')} type='date'/>
                <input {...register('age')} type='number' placeholder='Age'/>
                {
                    response && 
                    <p className={response?.success ? 'success' :'error'}>
                        {response?.message}
                    </p>
                }
                <button type='submit'>Add User</button>
            </form>
        </>
    )
}