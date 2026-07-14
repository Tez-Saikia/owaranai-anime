import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Home/Home'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import SecondUi from './SecondUi/SecondUi'
import ThirdUi from './3rdUi/ThirdUi'
import GhibliUi from './3rdUi/GhibliUi/GhibliUi'
import SearchResults from './Nav/SearchResults'
import FirstUi from './FirstUi/FirstUi'
import AllAnime from './SecondUi/All Anime/AllAnime'
import About from './SecondUi/About/About'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>
  },
  {
    path: "/firstui",
    element: <FirstUi/>
  },
  {
    path: "/secondui",
    element: <SecondUi/>
  },
  {
    path: "/anime/:id",
    element: <ThirdUi />
  },
  {
    path: "/ghibliui/:id", 
    element: <GhibliUi />
  },
  {
    path: "/search-results", 
    element: <SearchResults/>
  },
  {
    path: "/allanime",
    element: <AllAnime/>
  },
  {
    path: "/about",
    element: <About/>
  }
  
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}/>
  </StrictMode>,
)
