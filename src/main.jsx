import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from './assets/Layout/MainLayout.jsx';
import Home from './Components/Home.jsx';
import AddCoffee from './Components/AddCoffee.jsx';
import UpdateCoffee from './Components/UpdateCoffee.jsx';
import SignUp from './Components/SignUp.jsx';
import SignIn from './SignIn.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        loader:()=>fetch('http://localhost:5000/coffees'),
        Component: Home
      },
      {
        path: "/addCoffee",
        Component: AddCoffee
      },
      {
        path: "/updateCoffee/:id",
        Component: UpdateCoffee,
        loader:({params})=>fetch(`http://localhost:5000/coffees/${params.id}`)
      },
      {
        path:"/signUp",
        Component:SignUp
      },
      {
        path:"/signIn",
        Component:SignIn
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
