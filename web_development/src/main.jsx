import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
// 1. Import the Context Provider we just created
import { ShopContextProvider } from './context/ShopContext' 

createRoot(document.getElementById('root')).render(
  // 2. Wrap the Provider around EVERYTHING
  <ShopContextProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ShopContextProvider>
)