// import {useState}from 'react'
// import NewTask from '../TaskList/NewTask'

// const CreateTask = () => {
//     const [taskTitle, settaskTitle] = useState('')
//     const [taskdes, settaskdes] = useState('')
//     const [taskDate, settaskDate] = useState('')
//     const [assignTo, setassignTo] = useState('')
//     const [category, setcategory] = useState('')
//     const [Newtask, setNewtask] = useState({})
//     const submithandler = (e)=>{
//         e.preventDefault();

//         // settaskTitle('')
//         // setassignTo('')
//         // setcategory('')
//         // settaskTitle('')
//         // settaskdes('')

//         // console.log("Task create")
//         // console.log(taskTitle,taskdes,taskDate,assignTo,category)

//         setNewtask({taskTitle,taskdes,taskDate,category,active:false, newTask:true, failed:false,completed:false })
//         const data = JSON.parse(localStorage.getItem('employees'))
//         // console.log(data)
//         data.forEach((ele)=>{
//            if(assignTo==ele.firstName){
//             ele.tasks.push(newTask)
//             console.log(ele)
//            }
//         })
//          localStorage.setItem('employees', JSON.stringify(data));
//          settaskTitle('')
//         setassignTo('')
//         setcategory('')
//         settaskTitle('')
//         settaskdes('')
//     }
//     return (
//         <div className='p-5 bg-[#1c1c1c] mt-7 rounded '>
//             <form onSubmit={(e)=>{
//                 submithandler(e);
//             }} className='flex w-full flex-wrap items-start justify-between '>
//                 <div className='1/2'>

//                     <div>
//                         <h3 className='text-sm text-gray-300 mb-0.5'>Task Tittle</h3>
//                         <input
//                         value={taskTitle}
//                         onChange={(e)=>{
//                             settaskTitle(e.target.value)
//                         }}
//                         className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400 ' type="text" placeholder='make a your Design' />
//                     </div>

//                     <div>
//                         <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
//                         <input
//                         value={taskDate}
//                         onChange={(e)=>{
//                             settaskDate(e.target.value)
//                         }} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400 ' type='date' />
//                     </div>

//                     <div>
//                         <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
//                         <input
//                         value={assignTo}
//                         onChange={(e)=>{
//                             setassignTo(e.target.value)
//                         }} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400 ' type='text' placeholder='Employee name' />
//                     </div>

//                     <div>
//                         <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
//                         <input 
//                         value={category}
//                         onChange={(e)=>{
//                             setcategory(e.target.value)
//                         }}className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400 ' type='text' placeholder='Design,Dev etc' />
//                     </div>

//                 </div>
//                 <div className='w-1/2'>
//                     <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
//                     <textarea
//                     value={taskdes}
//                         onChange={(e)=>{
//                             settaskdes(e.target.value)
//                         }} className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400' rows={10} cols={30} name="" id="" ></textarea>
//                     <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
//                 </div>

//             </form>
//         </div>
//     )
// }

// export default CreateTask


// import { useState ,useContext } from 'react'
// import { Authcontext } from '../../context/AuthProvider'

// const CreateTask = () => {
//     const [userData,setUserData]=useContext(Authcontext)

//     const [taskTitle, settaskTitle] = useState('')
//     const [taskdes, settaskdes] = useState('')
//     const [taskDate, settaskDate] = useState('')
//     const [assignTo, setassignTo] = useState('')
//     const [category, setcategory] = useState('')

//     const submithandler = (e) => {
//         e.preventDefault()

//         const newTask = {
//             taskTitle,
//             taskdes,
//             taskDate,
//             category,
//             active: false,
//             newTask: true,
//             failed: false,
//             completed: false
//         }

//         const data = JSON.parse(
//             localStorage.getItem('employees')
//         ) || []

//         console.log(userData.employees)

//         const employee = data.find(
//             (ele) => ele.firstName === assignTo
//         )

//         if (employee) {

//             employee.tasks.push(newTask)


//             localStorage.setItem(
//                 'employees',
//                 JSON.stringify(data)
//             )


//             console.log('Task Created Successfully')
//             console.log(employee)

//             settaskTitle('')
//             settaskdes('')
//             settaskDate('')
//             setassignTo('')
//             setcategory('')

//         } else {
//             alert('Employee Not Found!')
//         }

//         // localStorage.setItem('employees', JSON.stringify(data))
//     }

//     return (
//         <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>

//             <form
//                 onSubmit={submithandler}
//                 className='flex w-full flex-wrap items-start justify-between'
//             >

//                 <div className='w-1/2'>

//                     {/* Task Title */}
//                     <div>
//                         <h3 className='text-sm text-gray-300 mb-0.5'>
//                             Task Title
//                         </h3>

//                         <input
//                             value={taskTitle}
//                             onChange={(e) => {
//                                 settaskTitle(e.target.value)
//                             }}
//                             className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400'
//                             type='text'
//                             placeholder='Make your Design'
//                             required
//                         />
//                     </div>

//                     {/* Date */}
//                     <div>
//                         <h3 className='text-sm text-gray-300 mb-0.5'>
//                             Date
//                         </h3>

//                         <input
//                             value={taskDate}
//                             onChange={(e) => {
//                                 settaskDate(e.target.value)
//                             }}
//                             className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400'
//                             type='date'
//                             required
//                         />
//                     </div>

//                     {/* Assign To */}
//                     <div>
//                         <h3 className='text-sm text-gray-300 mb-0.5'>
//                             Assign To
//                         </h3>

//                         <input
//                             value={assignTo}
//                             onChange={(e) => {
//                                 setassignTo(e.target.value)
//                             }}
//                             className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400'
//                             type='text'
//                             placeholder='Employee name'
//                             required
//                         />
//                     </div>

//                     {/* Category */}
//                     <div>
//                         <h3 className='text-sm text-gray-300 mb-0.5'>
//                             Category
//                         </h3>

//                         <input
//                             value={category}
//                             onChange={(e) => {
//                                 setcategory(e.target.value)
//                             }}
//                             className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400'
//                             type='text'
//                             placeholder='Design, Dev etc'
//                             required
//                         />
//                     </div>

//                 </div>

//                 {/* Description */}
//                 <div className='w-1/2'>

//                     <h3 className='text-sm text-gray-300 mb-0.5'>
//                         Description
//                     </h3>

//                     <textarea
//                         value={taskdes}
//                         onChange={(e) => {
//                             settaskdes(e.target.value)
//                         }}
//                         className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400'
//                         rows={10}
//                         placeholder='Enter task description...'
//                         required
//                     />

//                     <button
//                         type='submit'
//                         className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'
//                     >
//                         Create Task
//                     </button>

//                 </div>

//             </form>

//         </div>
//     )
// }

// export default CreateTask


import React, { useState, useContext } from 'react'
import { Authcontext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userData, setUserData] = useContext(Authcontext)

    const [taskTitle, settaskTitle] = useState('')
    const [taskdes, settaskdes] = useState('')
    const [taskDate, settaskDate] = useState('')
    const [assignTo, setassignTo] = useState('')
    const [category, setcategory] = useState('')

    // Create Task Function
    const submithandler = (e) => {
        e.preventDefault()

        // Check employee data
        if (!userData?.employees) {
            alert('Employee data not loaded!')
            return
        }

        // New Task Object
        const newTask = {
            taskTitle,
            taskdes,
            taskDate,
            category,
            active: false,
            newTask: true,
            completed: false,
            failed: false
        }

        // Find Employee
        const employee = userData.employees.find(
            (ele) =>
                ele.firstName.toLowerCase() ===
                assignTo.trim().toLowerCase()
        )

        // Employee Not Found
        if (!employee) {
            alert('Employee Not Found!')
            return
        }

        // Update Employee Data
        const updatedEmployees = userData.employees.map((ele) => {

            if (ele.id === employee.id) {

                return {
                    ...ele,

                    tasks: [
                        ...(ele.tasks || []),
                        newTask
                    ],

                    taskCounts: {
                        ...ele.taskCounts,
                        newTask:
                            (ele.taskCounts?.newTask || 0) + 1
                    }
                }
            }

            return ele
        })

        // Update React Context
        setUserData({
            ...userData,
            employees: updatedEmployees
        })

        // Update LocalStorage
        localStorage.setItem(
            'employees',
            JSON.stringify(updatedEmployees)
        )

        console.log('Task Created Successfully!')
        alert('Task Created Successfully!')

        // Reset Form
        settaskTitle('')
        settaskdes('')
        settaskDate('')
        setassignTo('')
        setcategory('')
    }

    return (

        <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>

            <form
                onSubmit={submithandler}
                className='flex w-full flex-wrap items-start justify-between'
            >

                {/* Left Side */}
                <div className='w-1/2'>

                    {/* Task Title */}
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>
                            Task Title
                        </h3>

                        <input
                            value={taskTitle}
                            onChange={(e) =>
                                settaskTitle(e.target.value)
                            }
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4'
                            type='text'
                            placeholder='Make your Design'
                            required
                        />
                    </div>

                    {/* Date */}
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>
                            Date
                        </h3>

                        <input
                            value={taskDate}
                            onChange={(e) =>
                                settaskDate(e.target.value)
                            }
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4'
                            type='date'
                            required
                        />
                    </div>

                    {/* Assign To */}
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>
                            Assign To
                        </h3>

                        <input
                            value={assignTo}
                            onChange={(e) =>
                                setassignTo(e.target.value)
                            }
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4'
                            type='text'
                            placeholder='Employee name e.g Rahul'
                            required
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>
                            Category
                        </h3>

                        <input
                            value={category}
                            onChange={(e) =>
                                setcategory(e.target.value)
                            }
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4'
                            type='text'
                            placeholder='Design, Dev etc'
                            required
                        />
                    </div>

                </div>

                {/* Right Side */}
                <div className='w-1/2'>

                    <h3 className='text-sm text-gray-300 mb-0.5'>
                        Description
                    </h3>

                    <textarea
                        value={taskdes}
                        onChange={(e) =>
                            settaskdes(e.target.value)
                        }
                        className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border border-gray-400'
                        placeholder='Enter task description...'
                        required
                    />

                    {/* Submit Button */}
                    <button
                        type='submit'
                        className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'
                    >
                        Create Task
                    </button>

                </div>

            </form>

        </div>
    )
}

export default CreateTask

