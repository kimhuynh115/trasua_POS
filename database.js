export const db = {

  getProducts(){
    return JSON.parse(localStorage.getItem('products') || '[]')
  },

  saveProducts(data){
    localStorage.setItem('products', JSON.stringify(data))
  },

  getOrders(){
    return JSON.parse(localStorage.getItem('orders') || '[]')
  },

  saveOrders(data){
    localStorage.setItem('orders', JSON.stringify(data))
  }

}

if(db.getProducts().length === 0){

  db.saveProducts([
    {
      id:1,
      name:'Trà sữa truyền thống',
      price:39000
    },
    {
      id:2,
      name:'Matcha Latte',
      price:45000
    },
    {
      id:3,
      name:'Cafe sữa',
      price:29000
    }
  ])
}
