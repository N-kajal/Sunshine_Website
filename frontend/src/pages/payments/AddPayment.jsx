import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/payments.css";
import PaymentHeader from "./PaymentHeader";

function AddPayment() {

  const navigate = useNavigate();

  const [payment, setPayment] = useState({
    userName: "",
  courseName: "",
  amountPaid: "",
  paymentDate: "",
  paymentMode: "",
  paymentStatus: "",
  transactionId: ""
  });

  const BASE_URL = "http://localhost:8080/v1/fees";

  // INPUT CHANGE
  const handleChange = (e) => {

    setPayment({
      ...payment,
      [e.target.name]: e.target.value
    });

  };

  // SAVE PAYMENT
  const handleSubmit = (e) => {

    e.preventDefault();

    fetch(BASE_URL, {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
        "X-Auth-Token": "edustaff@123"
      },

      body: JSON.stringify(payment)

    })

      .then(res => {

        if (!res.ok) {
          throw new Error();
        }

        return res.json();

      })

      .then(() => {

        alert("Payment added!");

        navigate("/payments");

      })

      .catch(() => {

        alert("Failed to add payment");

      });

  };

  return (

    <div className="payment-page">

      <div className="payment-content">

        {/* HEADER */}
        <PaymentHeader />

        {/* TITLE */}
        <h1>Add Payment</h1>

        {/* FORM */}
        <form className="payment-form" onSubmit={handleSubmit}>

          <input
            name="userName"
            placeholder="Student Name"
            onChange={handleChange}
            required
          />

          <input
            name="courseName"
            placeholder="Course Name"
            onChange={handleChange}
            required
          />

          <input
            name="amountPaid"
            placeholder="Amount"
            onChange={handleChange}
            required
          />

          <input
            name="paymentDate"
            type="date"
            onChange={handleChange}
            required
          />

          <input
            name="paymentMode"
            placeholder="Payment Mode"
            onChange={handleChange}
            required
          />

          <input
            name="paymentStatus"
            placeholder="Status"
            onChange={handleChange}
            required
          />

          <input
            name="transactionId"
            placeholder="Transaction ID"
            onChange={handleChange}
            required
          />

          <button type="submit">
            Save Payment
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddPayment;