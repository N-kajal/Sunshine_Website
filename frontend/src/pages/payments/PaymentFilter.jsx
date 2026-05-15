import { useState } from "react";
import "../../style/payments.css";
import PaymentHeader from "./PaymentHeader";

function PaymentFilter() {

  const [name, setName] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [mode, setMode] = useState("");
  const [course, setCourse] = useState("");
  const [date, setDate] = useState("");

  const [payments, setPayments] = useState([]);

  const BASE_URL = "http://localhost:8080/v1/fees";

  // SEARCH
  const handleSearch = () => {

    fetch(
      `${BASE_URL}/search?name=${name}&transactionId=${transactionId}&mode=${mode}&course=${course}&date=${date}`
    )

      .then(res => {

        if (!res.ok) {
          throw new Error("Search failed");
        }

        return res.json();

      })

      .then(data => {

        console.log("API:", data);

        setPayments(Array.isArray(data) ? data : []);

      })

      .catch((err) => {

        console.log(err);

        setPayments([]);

        alert("Search failed");

      });

  };

  return (

    <div className="payment-page">

      <div className="payment-content">

        {/* HEADER */}
        <PaymentHeader />

        {/* TITLE */}
        <h1>Search Payments</h1>

        {/* SEARCH */}
        <div className="payment-actions">

          <input
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Transaction ID"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
          />

          <input
            placeholder="Payment Mode"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
          />

          <input
            placeholder="Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button onClick={handleSearch}>
            Search
          </button>

        </div>

        {/* TABLE */}
        <table className="payment-table">

          <thead>

            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>COURSE</th>
              <th>AMOUNT</th>
              <th>MODE</th>
              <th>STATUS</th>
              <th>DATE</th>
              <th>TRANSACTION ID</th>
            </tr>

          </thead>

          <tbody>

            {!Array.isArray(payments) || payments.length === 0 ? (

              <tr>
                <td colSpan="8" className="no-data">
                  No results
                </td>
              </tr>

            ) : (

              payments.map((p) => (

                <tr key={p.id}>

                  <td>{p.id}</td>
                  <td>{p.userName}</td>
                  <td>{p.courseName}</td>
                  <td>{p.amountPaid}</td>
                  <td>{p.paymentMode}</td>
                  <td>{p.paymentStatus}</td>
                  <td>{p.paymentDate}</td>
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

export default PaymentFilter;