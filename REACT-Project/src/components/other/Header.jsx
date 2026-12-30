import {useState} from 'react'
import { setLocalStorage } from '../../utils/LocalStorage'

const Header = (props) => {
//   const [username, setusername] = useState('')
// if(!data){
//   setusername('Admin')
// } else{
//   setusername(data.firstName)
// }
const LogoutUser = ()=>{
  localStorage.removeItem('LoggedInUser')
  // console.log(props.changeuser)
  //  window.location.reload();
  props.changeuser('')
}

  return (
    <div className='flex items-end justify-between'>
        <h1 className='text-2xl' >Hello <br /> <span className='text-3xl font-bold'>{props.data?.firstName || 'Admin'}👋</span></h1>
        <button onClick={LogoutUser} className='bg-red-600 text-lg font-medium text-white px-5 py-3 rounded-sm'>Log Out</button>
      
    </div>
  )
}

export default Header
