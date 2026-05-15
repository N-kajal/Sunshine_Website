import { NavLink } from "react-router-dom";

function PaymentHeader() {
  return (
    <div className="payment-header">

      <h1>Fee Payments</h1>

      <div className="payment-tabs">
        <NavLink to="/payments">All Payments</NavLink>
        <NavLink to="/payments/add">Add Payment</NavLink>
        <NavLink to="/payments/filter">Search / Filter</NavLink>
      </div>

    </div>
  );
}

export default PaymentHeader;