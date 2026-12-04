import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import AccountDetail from './routes/AccountDetail'
import Cart from './routes/Cart'
import Dev from './routes/Dev'
import GameTopup from './routes/GameTopup'
import Home from './routes/Home'
import Ids from './routes/Ids'
import Orders from './routes/Orders'
import Topup from './routes/Topup'
import Vouchers from './routes/Vouchers'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="topup" element={<Topup />} />
          <Route path="topup/:gameId" element={<GameTopup />} />
          <Route path="ids" element={<Ids />} />
          <Route path="ids/:id" element={<AccountDetail />} />
          <Route path="vouchers" element={<Vouchers />} />
          <Route path="cart" element={<Cart />} />
          <Route path="orders" element={<Orders />} />
          <Route path="dev" element={<Dev />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
