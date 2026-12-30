import { useContext, useEffect, useState } from 'react'
import React from 'react'
import Login from './components/Auth/Login'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import { Authcontext } from './context/AuthProvider'

const App = () => {
  useEffect(() => {
    setLocalStorage();
    getLocalStorage();
  },[])
  // const [user, setUser] = useState(null);
  const [user, setUser] = useState(() => {
  const loggedInUser = localStorage.getItem('LoggedInUser');
  return loggedInUser ? JSON.parse(loggedInUser).role : null;
});
  const [loggedInUserData, setloggedInUserData] = useState(null)

  const [userData, setUserData] = useContext(Authcontext)
  // console.log(AuthData.employees)
  // const employees = AuthData?.employees || [];
  // console.log(employees)

  // console.log()

  useEffect(() => {
  
      const LoggedInUser = localStorage.getItem("LoggedInUser")
      
      if(LoggedInUser){
        
       const userData=JSON.parse(LoggedInUser)
       setUser(userData.role);
       setloggedInUserData(userData.data)
      }
     
  },[])

  const handleLogin = (email, password) => {
    if (email == "Admin@gmail.com" && password == '123') {
      setUser('admin');
      localStorage.setItem('LoggedInUser', JSON.stringify({ role: "admin" }))
      return;
      // console.log(user)
    } else if (userData) {
      // const employees = userData.find((e) => email == e.email && e.password == password)
      const employees = userData?.employees?.find((e) => 
    email === e.email && e.password === password
)
      if (employees) {
        setUser('employees');
        setloggedInUserData(employees)
        localStorage.setItem('LoggedInUser', JSON.stringify({ role: "employees",data:employees }))
      }

      // console.log(user)
    }
    else {
      alert("Invalid Cadentials")
    }
  }





  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashboard changeuser={setUser} /> : (user=='employees' ? <EmployeeDashboard changeuser={setUser}  data={loggedInUserData} /> : null )}

    </>
  )
// }
}

export default App
