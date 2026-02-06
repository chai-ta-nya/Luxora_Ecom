import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import '../Styles/Reg.css'

const Reg = () => {
  const [data, setData] = useState({ _id: "", name: "", phno: "", pwd: "" })
  const [confirmPwd, setConfirmPwd] = useState("")
  const [msg, setMsg] = useState("")
  const [showPwd, setShowPwd] = useState(false)
  const navigate = useNavigate()

  const fun = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
  }

  const add = () => {
    if (data._id && data.name && data.phno && data.pwd && confirmPwd) {
      if (data.pwd !== confirmPwd) {
        setMsg("Passwords do not match")
        return
      }
      axios.post("http://localhost:5001/reg", data).then((res) => {
        setMsg(res.data.msg)
        if (res.data.msg === "reg done") {
          navigate("/login")
        }
      })
    } else {
      setMsg("Enter data into all fields")
    }
  }

  return (
    <div className='con'>
      <div className='form'>
        {msg && <div className='msg'>{msg}</div>}
        <input type='text' placeholder='Enter Email' name="_id" onChange={fun} value={data._id} />
        <input type='text' placeholder='Enter Name' name="name" onChange={fun} value={data.name} />
        <input type='text' placeholder='Enter Phone Number' name="phno" onChange={fun} value={data.phno} />

        <div className="password-field">
          <input
            type={showPwd ? "text" : "password"}
            placeholder='Enter Password'
            name="pwd"
            onChange={fun}
            value={data.pwd}
          />
          <span onClick={() => setShowPwd(!showPwd)}>
            {showPwd ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <div className="password-field">
          <input
            type={showPwd ? "text" : "password"}
            placeholder='Confirm Password'
            value={confirmPwd}
            onChange={(e) => setConfirmPwd(e.target.value)}
          />
          <span onClick={() => setShowPwd(!showPwd)}>
            {showPwd ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button onClick={add}>Register</button>
      </div>
    </div>
  )
}

export default Reg
