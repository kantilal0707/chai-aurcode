import React from 'react'
import ReactDom from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AuthLayout, Login } from './compoent/index.js'
import AddPost from './compoent/pages/addPost.jsx'
import EditPost from './compoent/pages/editPost.jsx'
import Allposts from './compoent/pages/allposts.jsx'
import Signup from './compoent/signup.jsx'
import Post from './compoent/pages/post.jsx'
import Home from "./compoent/pages/home.jsx"

const router =  createBrowserRouter([
   {
    path: '/',
    element : <App/>,
    children :[
      {
        path : '/',
        element: <Home/>
      },
      {
        path : '/login',
        element:(
          <AuthLayout authentication = {false}>
            <Login/>
          </AuthLayout>
        )
      },
      {
        path : '/signup',
        element:(
          <AuthLayout authentication = {false}>
            <Signup/>
          </AuthLayout>
        )
      },
      {
        path : '/allposts',
        element:(
          <AuthLayout authentication >
            {""}
            <Allposts/>
          </AuthLayout>
        )
      },
      {
        path : '/addPost',
        element:(
          <AuthLayout authentication>
            {""}
           <AddPost/>
          </AuthLayout>
        )
      },
      {
        path : '/editPost',
        element:(
          <AuthLayout authentication >
            {""}
           <EditPost/>
          </AuthLayout>
        )
      },
      {
        path : '/post/:slug',
        element:(
          <AuthLayout authentication>
           <Post/>
          </AuthLayout>
        )
      }
    ]
   }
])

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   <Provider store = {store}>
    <RouterProvider router = { router}/>
    </Provider>
  </React.StrictMode>,
)
