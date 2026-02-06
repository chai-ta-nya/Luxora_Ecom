import axios from 'axios'
import React, { useContext, useState } from 'react'
import Ct from './Ct'
import { useNavigate, Link } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import '../Styles/Reg.css'

const Login = () => {
  const [data, setData] = useState({ "_id": "", "pwd": "" })
  const [msg, setMsg] = useState("")
  const [showPwd, setShowPwd] = useState(false)
  const navigate = useNavigate()
  const obj = useContext(Ct)

  const fun = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
  }

  const login = () => {
    axios.post("http://localhost:5001/login", data).then((res) => {
      if (res.data.token !== undefined) {
        obj.updstate(res.data)
        navigate("/")
      } else {
        setMsg(res.data.msg)
      }
    })
  }

  return (
    <div className='con'>
      <div className='form'>
        {msg && <div className='msg'>{msg}</div>}
        <input
          type="text"
          placeholder='Enter Email'
          name="_id"
          onChange={fun}
          value={data._id}
        />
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

        <div className="forgot-link">
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>

        <button onClick={login}>Login</button>
      </div>
    </div>
  )
}

export default Login
