import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import ProductList from './components/ProductList'
import CartModel from './components/CartModel'

function App() {

  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen , setIsCartOpen]= useState(false);


  const openCart = ()=>{
    setIsCartOpen(true);
  };
  
   const closeCart = () =>{
    setIsCartOpen(false);
   };

   const removeFromCart = (productId) =>{
    setCartItems(cartItems.filter((item)=> item.id !== productId));
   }

  return (
    <div className='bg-gray-200 min-h-screen'>
   
    <Navbar  cartCount={cartItems.length} openCart={openCart} />
    <ProductList cartItems={cartItems} setCartItems={setCartItems} />
    {
      isCartOpen && (
        <CartModel cartItems={cartItems} closeCart={closeCart} removeFromCart={removeFromCart}/>
      )
    }
  
    </div>
  )
}

export default App
