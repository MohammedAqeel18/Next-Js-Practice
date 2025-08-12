import { useEffect,useState } from "react";

export default function Users() {
    const [users,setUsers] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(()=> {

    fetch('https://randomuser.me/api/?results=5')
    .then((res)=> res.json())
    .then((data)=> {

        setUsers(data.results)
        setLoading(false)
    })
    },[])

    if (loading) return <p> Loading.......</p>

    return(
        <div>
         <h2> Random Users</h2>
         <ul>
         {users.map((users,index)=> (
         <li key={index}>
         <p>{users.name.first} {users.name.last}</p>
         <p> {users.email}</p>
         <p>{users.location.city}</p>   
         </li>   
         ))}   
            </ul>   
        </div>
    )
 
}
