import React from 'react'
import AcceptTask from './AcceptTask';
import NewTask from './NewTask';
import CompleteTask from './CompleteTask';
import FeildTask from './FeildTask';

const TaskList = ({data}) => {
    // console.log(data)
    return (
        <div id='tasklist' className='h-[65%] overflow-x-auto flex items-center gap-5 justify-start flex-nowrap w-full py-5 mt-10'>
            {/* <AcceptTask/>
            <NewTask/>
            <CompleteTask/>
            <FeildTask/> */}

            {data.tasks.map((elem ,index)=>{
                if(elem.active){
                    return <AcceptTask  key={index} data={elem} />
                }
                if(elem.newTask){
                    return <NewTask  key={index} data={elem} />
                }
                if(elem.completed){
                    return <CompleteTask  key={index} data={elem} />
                }
                if(elem.failed){
                    return <FeildTask  key={index} data={elem} />
                }
            })}






        </div>
    )
}

export default TaskList;
