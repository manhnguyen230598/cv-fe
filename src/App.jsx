import React from 'react';
import './App.css'
import Layout from './components/Layout'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import routes from './routes/routes.jsx';



function App() {
  return (
    <Layout>
      <Router>
        <Routes>
          {routes.map(({ path, element }, index) => (
            <Route key={index} path={path} element={element} />
          ))}
        </Routes>
      </Router>
    </Layout>

    // <>
    //   <Layout>
    //     <Login />
    //   </Layout>
    // </>
  )
}

export default App
