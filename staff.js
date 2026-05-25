import { db } from './database.js'

export function renderStaffOrders(){

  const orders = db.getOrders()

  const html = orders.map(order=>`
    <div class="product">
      <h3>${order.id}</h3>

      <p>Trạng thái: ${order.status}</p>

      <ul>
        ${order.items.map(i=>`
          <li>${i.name}</li>
        `).join('')}
      </ul>

      <button onclick="completeOrder('${order.id}')">
        Hoàn thành
      </button>
    </div>
  `).join('')

  document.getElementById('staffOrders').innerHTML = html
}

window.completeOrder = function(id){

  const orders = db.getOrders()

  const order = orders.find(o=>o.id===id)

  if(order){
    order.status = 'done'
  }

  db.saveOrders(orders)

  renderStaffOrders()
}
