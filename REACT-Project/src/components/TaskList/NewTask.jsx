import React from 'react'

const colors = [
  'bg-blue-400',
  'bg-purple-400',
  'bg-green-400',
  'bg-pink-400',
  'bg-yellow-400',
  'bg-orange-400'
]

const NewTask = ({data}) => {
     const randomColor = colors[Math.floor(Math.random() * colors.length)]
  return (
   <div className={`shrink-0 h-full w-[30%] p-2 ${randomColor} rounded-xl`}>                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>{data.category}</h3>
                    <h4 className='text-sm'>{data.taskDate}</h4>
                </div>
                <h2 className='mt-2 text-lg font-semibold'>{data.taskTitle}</h2>
                <p className='text-xs mt-1'>{data.taskdes}</p>
                <div className='mt-4'>
                    <button>Accept Task</button>
                </div>
            </div>
  )
}

export default NewTask
