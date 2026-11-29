import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import '@fontsource-variable/inter'
import './styles/globals.css'
import LandingPage from './pages/LandingPage'
import QuestionarioPage from './pages/QuestionarioPage'
import PerfilPage from './pages/PerfilPage'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/questionario" element={<QuestionarioPage />} />
        <Route path="/perfil/:id" element={<PerfilPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
