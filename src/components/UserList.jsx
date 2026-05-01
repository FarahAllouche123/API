import axios from "axios"
import { useEffect,useState } from "react"
import User from "./User";

const UserList = () => {
  const [users,setUsers]=useState([ ])

  useEffect(() => {
    const fetchUsers= async()=>{
      try{
      const response =await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      setUsers(response.data)
    }catch(error){
      console.log(error)
    }
    };
    fetchUsers();

 }, [])

if(users.length===0) return  <h2 className="text-center mt-5">Loading users...</h2>
  return (
    <div className="users">
      {users.map((user)=>(
        <User key={user.id}user={user}/>
      ))}
    </div>
  )
}

export default UserList
