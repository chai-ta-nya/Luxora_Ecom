import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Ct from './Ct'
import '../Styles/Addprod.css'
const Addprod = () => {
  let [data,setData]=useState({'name':'','price':'','pimg':'','desc':'','cat':''})
  let fun=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }
  let fun1=(e)=>{
    setData({...data,'pimg':e.target.files[0]})
  }
  let navigate=useNavigate()
  let obj=useContext(Ct)
useEffect(()=>{
  if(obj.state.token==="")
  {
    navigate("/login")
  }
},[obj.state.token,navigate])
let addprod=()=>{
  let fd=new FormData()
  for(let p in data)
  {
    fd.append(p,data[p])
  }
  axios.post('http://localhost:5001/add',fd,{"headers":{"Authorization":obj.state.token,"uid":obj.state._id}}).then((res)=>{
    navigate("/")
  })
}
return (
  <div className='form-page'>
    <div className='form'>
      <input type='text' placeholder='Enter product name' onChange={fun} name="name" />
      <input type='text' placeholder='Enter price' onChange={fun} name='price' />
      <input type='text' placeholder='Enter category' onChange={fun} name='cat' />
      <textarea onChange={fun} name='desc' placeholder='Product description'></textarea>
      <input type='file' onChange={fun1} />
      <button onClick={addprod}>🆕🛍️Add Product</button>
    </div>
  </div>
)
}

export default Addprod