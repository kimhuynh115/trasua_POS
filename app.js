import { renderProducts, placeOrder } from './customer.js'
import { renderStaffOrders } from './staff.js'

window.placeOrder = placeOrder

window.showPage = function(page){
  document.querySelectorAll('.page').forEach(p=>{
    p.classList.remove('active')
  })

  document.getElementById(page).classList.add('active')

  if(page === 'staff'){
    renderStaffOrders()
  }
}

renderProducts()
