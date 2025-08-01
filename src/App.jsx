import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState('olive')


  // function changeColor(color){
  //   setColor(color)
  // }

  // function defaultColor(color){
  //   setColor(color)
  // }

    return (
    <>
    <h1 className="text-center text-3xl font-bold p-4 text-black bg-black/20">
        Background Color Changer
      </h1>
     <div className='w-full h-screen duration-200' style={{backgroundColor: color}}>
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
        <button onClick={() => setColor('yellow')}
        className='outline-none px-4 py-1 rounded-full shadow-lg text-black bg-yellow-400 text-white'>Yellow</button>
        <button className='outline-none px-4 py-1 rounded-full shadow-lg text-black bg-blue-400 text-white'
        onClick={() => setColor('#ADD8E6')}>Blue</button>
        <button className='outline-none px-4 py-1 rounded-full shadow-lg text-black bg-[#808000] text-white'
        onClick={() => setColor('#808000')}>Default</button>
        </div>
      </div>
     </div>
    </>
  )
}

export default App