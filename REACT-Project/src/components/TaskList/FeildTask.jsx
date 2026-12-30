import React from 'react'

const FeildTask = ({data}) => {
    return (
        <div className=' shrink-0 h-full w-[30%] p-2 bg-yellow-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-2 text-lg font-semibold'>{data.taskTitle}</h2>
            <p className='text-xs mt-1'>{data.
                taskDescription
            }</p>
            <div className='mt-2'>
                <button className='w-full'>
                    Failed

                </button>
            </div>
        </div>
    )
}

export default FeildTask
