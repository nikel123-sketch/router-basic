import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './component/Root/Root.jsx'
import Home from './component/home/Home.jsx'
import About from './component/About/About.jsx'
import Blog from './component/Blog/Blog.jsx'
import Privacy from './component/privacy/Privacy.jsx'
import User from './component/User/User.jsx'
import User2 from './component/User2/User2.jsx'
import Data from './component/Data/Data.jsx'

const promise=fetch('https://jsonplaceholder.typicode.com/users')
.then(res=>res.json())

const router=createBrowserRouter([
  
  {
    path:'main',
    Component:Root,
    children:[
      {index:true, Component:Home},
      {path:'about', Component:About},
      {path:'blog', Component: Blog},
      {path:'privacy', Component: Privacy},
     {
      path:'user',
      loader:async()=>fetch('https://jsonplaceholder.typicode.com/users'),
      
      Component: User
     },
     {
      path:'user2',
      element:<Suspense fallback={<p>loading...</p>}>
         <User2 promise={promise}></User2>
      </Suspense>
      
     },
    {
      path:'user/:datas',
      Component:Data
    }
    ]
  
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
)
