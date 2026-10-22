import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Recipes from './Recipes.jsx';
import Products from './Products.jsx';
import Hero from './Hero.jsx';
import Display from './Display.jsx';
import Displayrecipe from './Displayrecipes.jsx';
import Contact from './Contact.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Hero />
      },
      {
        path: "/hero",
        element: <Hero />
      },
      {
        path: "/recipes",
        element: <Recipes />
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/display/:id",
        element: <Display />
      },
      {
        path: "/displayrecipe/:id",
        element: <Displayrecipe />
      },
      {
        path: "/contact",
        element: <Contact />
      }
    ]
  }
]


);
createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
