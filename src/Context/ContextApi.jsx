import React, { createContext, useContext, useState } from 'react'

export const AuthContext = createContext();
function ContextApi({children}) {
  const [homeApiData,sethomeApiData]=useState(" coading")
  return (
    <AuthContext.Provider value={{homeApiData,sethomeApiData}}>
      {children}
    </AuthContext.Provider>
  )
}

export default ContextApi