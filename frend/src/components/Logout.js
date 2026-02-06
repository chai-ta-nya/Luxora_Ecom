import React, { useContext, useEffect, useState } from 'react';
import Ct from './Ct';
import { useNavigate } from 'react-router-dom';
import '../Styles/Logout.css'; // Create this CSS file

const Logout = () => {
  const obj = useContext(Ct);
  const navigate = useNavigate();
  const [showMsg, setShowMsg] = useState(true);

  useEffect(() => {
    obj.updstate({ token: '', _id: '', name: '', role: '' });

    // Show message for 2 seconds, then navigate
    setTimeout(() => {
      setShowMsg(false);
      navigate('/');
    }, 2000);
  }, [obj, navigate]);

  return (
    <div className="logout-msg">
      {showMsg && <h2>👋 Thank you for visiting, come back soon!</h2>}
    </div>
  );
};

export default Logout;
