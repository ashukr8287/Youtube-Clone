import React, { useState } from 'react'
import Sidebar from '../Sidebar/Sidebar'
import Homepage from '../HomePage/Homepage'
import { Route, Routes, useLocation } from 'react-router-dom'
import SingleVideoPage from '../SingleVideoPage/SingleVideoPage'
import Suggestions from '../SmallComponents/Suggestions '
import MainSearchPage from '../SearchPage/MainSearchPage'
import NotFound from '../SmallComponents/NotFound'

function MainPage() {
  let location=useLocation();
  return (
   <div className="flex">
{location.pathname === "/" || location.search.includes("search_query=") ? (
  <Sidebar />
) : null}

      <div className={` flex-1  overflow-hidden`} style={{willChange:"transform"}}>
         {location.pathname==="/" ? ( <Suggestions/>) : null}
        
        <Routes>
          <Route path="/" element={<Homepage/>}/>
          <Route path="/watch/:videoId" element={<SingleVideoPage/>} />
          <Route path="/results" element={<MainSearchPage/>} />
          {/* Add more routes as needed */}
          <Route path="*" element={<NotFound/>}/>
          
        </Routes>
      </div>
    </div>
  )
}

export default MainPage
