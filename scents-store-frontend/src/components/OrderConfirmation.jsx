import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/OrderConfirmation.css';

function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/orders/${orderId}/order_details/`)
      .then(res => setOrder(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) return <div className="loading">Loading order details...</div>;

  if (!order) return <div className="error">Order not found</div>;

  return (
    <div className="confirmation-container">
      <div className="success-message">
        <div className="checkmark">✓</div>
        <h1>Order Confirmed!</h1>
        <p>Thank you for your purchase</p>
      </div>

      <div className="confirmation-details">
        <div className="order-info">
          <h2>Order #<strong>{order.id}</strong></h2>
          <p>Order Date: {new Date(order.created_at).toLocaleDateString()}</p>
          <p>Status: <strong>{order.status.toUpperCase()}</strong></p>
        </div>

        <div className="shipping-info">
          <h3>Shipping Address</h3>
          <p>{order.first_name} {order.last_name}</p>
          <p>{order.address}</p>
          <p>{order.city}, {order.state} {order.postal_code}</p>
          <p>{order.country}</p>
          <p>Email: {order.email}</p>
          <p>Phone: {order.phone}</p>
        </div>

        <div className="order-items">
          <h3>Items Ordered</h3>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map(item => (
                <tr key={item.id}>
                  <td>{item.product.name}</td>
                  <td>{item.quantity}</td>
                  <td>${parseFloat(item.price).toFixed(2)}</td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="order-totals">
          <div className="totals-row">
            <span>Subtotal:</span>
            <span>${(order.total_amount - order.shipping_cost).toFixed(2)}</span>
          </div>
          <div className="totals-row">
            <span>Shipping:</span>
            <span>${parseFloat(order.shipping_cost).toFixed(2)}</span>
          </div>
          <div className="totals-row total">
            <span>Total:</span>
            <span>${parseFloat(order.total_amount).toFixed(2)}</span>
          </div>
        </div>

        <button 
          className="continue-btn"
          onClick={() => navigate('/')}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default OrderConfirmation;
