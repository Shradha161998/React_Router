import React, { useEffect, useState } from 'react'
import {useLoaderData} from 'react-router-dom'
function GitHub() {
    // const [data,setData] = useState([])
    // useEffect(()=> {
    //     fetch('https://api.github.com/users/hiteshchoudhary').then(res=> res.json()).then(data=> {
    //         console.log(data);
    //         setData(data)
    //     })
    // },[])

    const data = useLoaderData()
  return (
    <div className='bg-gray-600 text-center m-4 p-4 text-white text-3xl'>
        GitHub Followers: {data.followers}
        <img src='https://images.pexels.com/photos/6898856/pexels-photo-6898856.jpeg' alt='Git Picture' width={200}/>
    </div>
  )
}

export default GitHub

export const gitHubInfoLoader = async  () => {
    const response = await fetch('https://api.github.com/users/hiteshchoudhary');
    return response.json()
}