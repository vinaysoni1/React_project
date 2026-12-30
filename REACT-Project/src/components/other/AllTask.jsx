import React, { useContext } from 'react'
import { Authcontext } from '../../context/AuthProvider'

const AllTask = () => {
    const [userData,setUserData]=useContext(Authcontext)
    // console.log(authdata)
  return (
    <div className='bg-[#1c1c1c] p-5 rounded mt-5'>
        <div className='bg-red-400  mb-5 py-2 px-4 flex justify-between rounded '>
            <h2 className='w-1/5 text-lg font-medium '>Employee Name</h2>
            <h3 className='w-1/5 text-lg font-medium '>New Task</h3>
            <h5 className='w-1/5 text-lg font-medium '>Active Task</h5>
            <h5 className='w-1/5 text-lg font-medium '>Completed </h5>
            <h5 className='w-1/5 text-lg font-medium '>Faild </h5>
        </div>
        <div className=' '>
        {userData.employees.map((e,index)=>{
            return <div   key={e.id || index}  className=' border-2  border-green-500 mb-5 py-2 px-4 flex justify-between rounded '>
            <h2 className='w-1/5  text-lg font-medium  ' >{e.firstName}</h2>
            <h3 className='w-1/5  text-lg font-medium  ' style={{ color: 'blue' }}>{e.taskCounts. newTask}</h3>
            <h5 className='w-1/5  text-lg font-medium ' style={{ color: 'yellow' }}>{e.taskCounts.active}</h5>
            <h5 className='w-1/5  text-lg font-medium ' style={{ color: 'white' }}>{e.taskCounts.completed}</h5>
             <h5 className='w-1/5 text-lg font-medium  ' style={{ color: 'red' }}>{e.taskCounts.failed}</h5>
        </div>

        })}
        </div>
      
    </div>
  )
}

export default AllTask


