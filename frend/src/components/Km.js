import React, { useContext, useEffect, useState } from 'react';
import Ct from './Ct';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';
import '../Styles/Km.css';

const Km = () => {
  const obj = useContext(Ct);
  const [prodobj, setProd] = useState("");
  const [rv, setRv] = useState({ text: "", rt: 5 });
  const [hover, setHover] = useState(-1);
  const navigate = useNavigate();

  useEffect(() => {
    setProd(obj.state.proddet);
  }, [obj.state.proddet]);

  const addToCart = () => {
    axios
      .post(
        "http://localhost:5001/addcart",
        {
          uid: obj.state._id,
          pid: prodobj._id,
          pimg: prodobj.pimg,
          price: prodobj.price,
          name: prodobj.name,
          qty: 1,
        },
        { headers: { Authorization: obj.state.token } }
      )
      .then(() => navigate("/cart"));
  };

  const addComment = () => {
    axios
      .put(
        "http://localhost:5001/addcom",
        { ...rv, name: obj.state.name, _id: prodobj._id },
        { headers: { Authorization: obj.state.token } }
      )
      .then((res) => {
        setProd(res.data);
        setRv({ text: "", rt: 5 });
      });
  };

  return (
    <div className="km-container">
      {prodobj && (
        <div className="card km-card">
          <img
            src={`http://localhost:5001/pimgs/${prodobj.pimg}`}
            className="kmimg"
            alt="product"
          />
          <div className="card-body">
            <h5 className="card-title text-secondary">
              {prodobj.name.toUpperCase()}
            </h5>
            <p><b>Price: </b>₹{prodobj.price}</p>
            <p><b>Category: </b>{prodobj.cat}</p>
            <p className="p"><b>Description: </b>{prodobj.desc}</p>

            <h2>🗣️ User Comments</h2>
            {prodobj.comm.map((com, index) => (
              <div key={index} className="comment-card">
                <h4>{com.name}</h4>
                <p>{com.text}</p>
                <Rating
                  name="half-rating-read"
                  defaultValue={com.rt}
                  precision={0.5}
                  readOnly
                />
              </div>
            ))}

            {obj.state.token && (
              <div className="comment-input">
                <input
                  type="text"
                  name="text"
                  value={rv.text}
                  onChange={(e) =>
                    setRv({ ...rv, text: e.target.value })
                  }
                  placeholder="Write your comment..."
                  className="comment-textbox"
                />

                <Rating
                  name="hover-feedback"
                  value={rv.rt}
                  precision={0.5}
                  onChange={(event, newValue) =>
                    setRv({ ...rv, rt: newValue })
                  }
                  onChangeActive={(event, newHover) =>
                    setHover(newHover)
                  }
                  emptyIcon={
                    <StarIcon
                      style={{ opacity: 0.55 }}
                      fontSize="inherit"
                    />
                  }
                />

                <button className="addcom" onClick={addComment}>
                  ✍️Add Comment
                </button>
              </div>
            )}

            <div className="btn-group">
              <button className="addcart" onClick={addToCart}>
                🛒 Add to Cart
              </button>
              <Link to="/" className="goto">
                🛍️ Go to Products
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Km;
