import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/payments.css";
import PaymentHeader from "./PaymentHeader";

function Payments() {
  const [payments, setPayments] = useState([]);
  const navigate = useNavigate();

  const BASE_URL = "http://localhost:8080/v1/fees"; 
  // ⚠️ use correct endpoint (your backend uses FeePayment)

  const fetchPayments = () => {
    fetch(BASE_URL)
      .then(res => res.json())
      .then(data => setPayments(data))
      .catch(() => alert("Failed to fetch payments"));
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div className="payment-page">

     

      {/* CONTENT */}
      <div className="payment-content">

        <div className="payment-header">
          
        </div>

      
        <PaymentHeader />

        {/* TABLE */}
        <table className="payment-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>STUDENT</th>
              <th>COURSE</th>
              <th>AMOUNT</th>
              <th>DATE</th>
              <th>MODE</th>
              <th>STATUS</th>
              <th>TXN ID</th>
            </tr>
          </thead>

          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan="8" className="no-data">
                  No fee records found
                </td>
              </tr>
            ) : (
              payments.map(p => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.userName}</td>
                  <td>{p.courseName}</td>
                  <td>{p.amountPaid}</td>
                  <td>{p.paymentDate}</td>
                  <td>{p.paymentMode}</td>
                  <td>{p.paymentStatus}</td>
                  <td>{p.transactionId}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Payments;