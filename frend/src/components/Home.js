import axios from "axios"
import { useContext, useEffect, useState } from "react"
import Ct from "./Ct"
import { useNavigate } from "react-router-dom"
import '../Styles/Home.css'

const Home = () => {
  let [prod,setProd]=useState([])
  let obj=useContext(Ct)
  let navigate=useNavigate()
  let [f,setF]=useState(true)
  useEffect(()=>{
    axios.get("http://localhost:5001/products").then((res)=>{
      setProd(res.data)
    })

  },[f])
  let addcart=(prodobj)=>{
    axios.post("http://localhost:5001/addcart",{'uid':obj.state._id,'pid':prodobj._id,'pimg':prodobj.pimg,'price':prodobj.price,'name':prodobj.name,'qty':1},{"headers":{"Authorization":obj.state.token}}).then((res)=>{
      let fl=window.confirm('continue shopping?')
      if(!fl)
      {
navigate("/cart")
      }


    })

  }
  let knowmore=(prodobj)=>{
    obj.updstate({"proddet":prodobj})
    navigate("/km")
  }
  let edit=(prodobj)=>{
    obj.updstate({"proddet":prodobj})
    navigate("/edit")
  }
  let del=(pid)=>{
    axios.delete(`http://localhost:5001/delprod/${pid}`,{"headers":{"Authorization":obj.state.token,"uid":obj.state._id}}).then((res)=>{
setF(!f)
    })
  }

  return (
    <div className="cardcon">
      {
        prod.map((prodobj)=>{
          return(<div className="card">
            <img src={`http://localhost:5001/pimgs/${prodobj.pimg}`} alt="abc"/>
            <div>
              <h5>{prodobj.name.toUpperCase()}</h5>
              <p>Price:{prodobj.price}</p>
              <p>Cat:{prodobj.cat}</p>

              <div className="btn-pair">
  <button onClick={() => knowmore(prodobj)}>🔍Know more</button>
  {obj.state.token !== "" && <button onClick={() => addcart(prodobj)}>🛒Addcart</button>}
</div>
<div className="btn-pair">
  {obj.state.token !== "" && obj.state.role === "admin" && <button onClick={() => edit(prodobj)}>📝Edit</button>}
  {obj.state.token !== "" && obj.state.role === "admin" && <button onClick={() => del(prodobj._id)}>🚮Delete</button>}
</div>
              </div>
            

          </div>)
        })
      }

    </div>
  )
}

export default Home