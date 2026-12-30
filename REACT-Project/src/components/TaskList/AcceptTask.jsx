import React from 'react'

const AcceptTask = ({ data }) => {
    console.log(data)
    return (
        <div className=' shrink-0 h-full w-[30%] p-2 bg-red-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-2 text-lg font-semibold'>{data.taskTitle}</h2>
            <p className='text-xs mt-1'>{data.
                taskdes
            }</p>
            <div className='flex justify-between mt-4'>
                <button className='bg-green-500 py-1 px-2 text-sm'>Mark as Completed</button>
                <button className='bg-red-500 py-1 px-2 text-sm'>Mark as Failed</button>
            </div>
        </div>
    )
}

export default AcceptTask
