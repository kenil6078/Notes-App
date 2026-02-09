import React from 'react'
import SpotlightCard from './components/SpotlightCard'
import Form from './components/Form'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <>
     <ToastContainer position="top-center" autoClose={3000} />
    <Form />
    </>
  )
}

export default App