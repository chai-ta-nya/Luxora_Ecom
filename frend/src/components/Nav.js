import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import Ct from './Ct'
import '../Styles/Nav.css'
import Badge from '@mui/material/Badge'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'

const Nav = () => {
  let obj = useContext(Ct)
  const firstLetter = obj.state.name ? obj.state.name.charAt(0).toUpperCase() : ''

  return (
    <div className='navbar navbar-dark bg-dark'>
      <Link to="/">Products</Link>
      {obj.state.token === "" && <Link to="/reg">Register</Link>}
      {obj.state.token === "" && <Link to="/login">Login</Link>}
      {obj.state.token !== "" && obj.state.role === "admin" && <Link to="/add">AddProd</Link>}
      {obj.state.token !== "" && (
        <Link to="/cart" className="cart-link">
          <Badge badgeContent={obj.state.cartlength} color="error">
            <ShoppingCartIcon style={{ color: "white" }} />
          </Badge>
        </Link>
      )}
      {obj.state.token !== "" && <Link to="/logout">Logout</Link>}
      {obj.state.token !== "" && (
        <div className='user-avatar'>{firstLetter}</div>
      )}
    </div>
  )
}

export default Nav
