import React from 'react'
import Sidebar from './Components/Sidebar'
import MiddleContent from './Components/MiddleContent'

const App = () => {
  return (
    <div className='bg-black h-screen flex flex-row'>
      <Sidebar />
      <MiddleContent />
    </div>
  )
}

export default App
