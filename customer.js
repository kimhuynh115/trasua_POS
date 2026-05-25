import { db } from './database.js'

let cart = []

export function renderProducts(){

  const products = db.getProducts()

  const html = products.map(p=>`
    <div class="product">
      <h3>${p.name}</h3>
      <p>${p.price.toLocaleString()}đ</p>

      <button onclick="addToCart(${p.id})">
        Thêm vào giỏ
      </button>
    </div>
  `).join('')

  document.getElementById('productGrid').innerHTML = html
}

window.addToCart = function(id){

  const product = db.getProducts().find(p=>p.id===id)

  cart.push(product)

  renderCart()
}

function renderCart(){

  const html = cart.map(item=>`
    <div>
      ${item.name} - ${item.price.toLocaleString()}đ
    </div>
  `).join('')

  document.getElementById('cartItems').innerHTML = html
}

export function placeOrder(){

  if(cart.length === 0){
    alert('Giỏ hàng trống')
    return
  }

  const orders = db.getOrders()

  orders.push({
    id:'ORD' + Date.now(),
    items:cart,
    status:'new',
    createdAt:new Date().toISOString()
  })

  db.saveOrders(orders)

  cart = []

  renderCart()

  alert('Đặt món thành công')
}
