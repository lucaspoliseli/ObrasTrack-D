// src/App.js
import './App.css';
import React from 'react';
import { Routes, Route, BrowserRouter, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext/AuthContext';

import Header from './components/Header/Header';
import Obras from './Pages/ObrasCadastradas/Obras';
import CadastroObra from './Pages/CadastroObra/CadastroObra';
import DetalhesObra from './Pages/DetalhesObras/DetalhesObra';
import DetalhesPerfil from './Pages/Perfil/DetalhesPerfil';
import EditarPerfil from './Pages/Perfil/EditarPerfil';
import Login from './Pages/Login/Login';
import Footer from './components/Footer/Footer';
import Home from './Pages/Home/Home';
import CadastroEtapas from './Pages/CadastroEtapas/CadastroEtapas';
import CadastroUsuario from './Pages/CadastroUsuario/CadastroUsuario';
import MinhasObras from './Pages/MinhaObra/MinhasObras';

// --- Guards ---
function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null; // ou um spinner
  return user ? children : <Navigate to="/login" replace />;
}

function EngenheiroRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;

  const role = (user.funcao || user.role || user.papel || "")
    .toString()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim()
    .toLowerCase();

  const isEng = role.includes("engenheiro") || role.startsWith("eng");
  return isEng ? children : <Navigate to="/home" replace />;
}


// Conteúdo que usa useLocation (precisa estar **dentro** do BrowserRouter)
function AppContent() {
  const location = useLocation();
  const hideBars = ['/', '/login', '/cadastro'].includes(location.pathname);

  return (
    <>
      {!hideBars && <Header id="header-style" />}

      <main className="pages-background">
        <Routes>
          {/* Públicas */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<CadastroUsuario />} />

          {/* Protegidas (logado) */}
          <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
          <Route path="/obras" element={<PrivateRoute><Obras /></PrivateRoute>} />
          <Route path="/minhas-obras" element={<PrivateRoute><MinhasObras /></PrivateRoute>} />
          <Route path="/detalhesObra/:id" element={<PrivateRoute><DetalhesObra /></PrivateRoute>} />
          <Route path="/detalhesperfil" element={<PrivateRoute><DetalhesPerfil /></PrivateRoute>} />
          <Route path="/editar-perfil" element={<PrivateRoute><EditarPerfil /></PrivateRoute>} />
          <Route path="/cadastroetapas" element={<PrivateRoute><CadastroEtapas /></PrivateRoute>} />

          {/* Protegida e somente Engenheiro */}
          <Route path="/cadastroobra" element={<EngenheiroRoute><CadastroObra /></EngenheiroRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>

        {!hideBars && <Footer />}
      </main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
