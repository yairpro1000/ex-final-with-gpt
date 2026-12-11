import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { GuestbookPage } from "./pages/GestbookPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GuestbookPage />} />
      </Routes>
    </BrowserRouter>
  )
}