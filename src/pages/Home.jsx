import React from 'react'
import userContext from '../userContext.jsx'
import { useContext } from 'react'



function Home() {

    const {name,setName} = useContext(userContext)

  return (
    <>
    <h1> Example of props drilling..</h1>
    <h2>{name}</h2>
    <br />
    <button onClick={()=>{setName("upadeted inital value using use context")}}>update state</button>
    </>
  )
}

export default Home