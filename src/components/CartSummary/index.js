// src/components/CartSummary/index.js
import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      let totalAmount = 0

      cartList.forEach(eachCartItem => {
        totalAmount += eachCartItem.price * eachCartItem.quantity
      })

      // ✅ DISTINCT items count (NOT total quantity)
      const totalItems = cartList.length

      return (
        <div className="cart-summary-container">
          <h1 className="order-total-heading">
            Order Total:{' '}
            <span className="order-total-value">Rs {totalAmount}/-</span>
          </h1>

          <p className="total-items">{totalItems} Items in cart</p>

          <button type="button" className="checkout-button">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
