import React, { useState } from 'react'

const App = () => {

const [task, settask] = useState('')
const [starttime, setstarttime] = useState('')
const [endtime, setendtime] = useState('')
const [totaltask, settotaltask] = useState([])

function taskhandler(e){
  settask(e.target.value)
}

function starttimehandler(e){
  setstarttime(e.target.value)
}

function endtimehandler(e){
  setendtime(e.target.value)
}

function submithandler(e){
  e.preventDefault()

  settotaltask([...totaltask,{task:task,start:starttime,end:endtime}])
  setstarttime('')
  setendtime('')
  console.log(totaltask)
  let a = endtime-starttime
  console.log(a)
}



  return (
    <>
    <header className='bg-black text-white text-center p-3 text-2xl'>Task Scheduler UI</header>
    <main>
      <form
      onSubmit={(e)=>{
      submithandler(e)
      }}
      className='flex gap-5 mt-5'>
        <input 
        value={task}
        onChange={(e)=>{
          taskhandler(e)
        }}
        className='border border-black px-3' type="text" placeholder='your task' />
        <input 
        value={starttime}
        onChange={(e)=>{
          starttimehandler(e)
        }}
        className='border border-black px-3' type="time" placeholder='start time' />
        <input 
        value={endtime}
        onChange={(e)=>{
          endtimehandler(e)
        }}
        className='border border-black px-3' type="time" placeholder='end time' />
        <button className='bg-black text-white px-3 py-2'>Add task</button>
      </form>

      <div className='grid grid-cols-1 '>
        <div className='border border-black h-10 w-70 ml-8 mt-7'>0</div>
        <div className='border border-black h-10 w-70 ml-8'>1</div>
        <div className='border border-black h-10 w-70 ml-8'>2</div>
        <div className='border border-black h-10 w-70 ml-8'>3</div>
        <div className='border border-black h-10 w-70 ml-8'>4</div>
        <div className='border border-black h-10 w-70 ml-8'>5</div>
        <div className='border border-black h-10 w-70 ml-8'>6</div>
        <div className='border border-black h-10 w-70 ml-8'>7</div>
        <div className='border border-black h-10 w-70 ml-8'>8</div>
        <div className='border border-black h-10 w-70 ml-8'>9</div>
        <div className='border border-black h-10 w-70 ml-8'>10</div>
        <div className='border border-black h-10 w-70 ml-8'>11</div>
        <div className='border border-black h-10 w-70 ml-8'>12</div>
        <div className='border border-black h-10 w-70 ml-8'>13</div>
        <div className='border border-black h-10 w-70 ml-8'>14</div>
        <div className='border border-black h-10 w-70 ml-8'>15</div>
        <div className='border border-black h-10 w-70 ml-8'>16</div>
        <div className='border border-black h-10 w-70 ml-8'>17</div>
        <div className='border border-black h-10 w-70 ml-8'>18</div>
        <div className='border border-black h-10 w-70 ml-8'>19</div>
        <div className='border border-black h-10 w-70 ml-8'>20</div>
        <div className='border border-black h-10 w-70 ml-8'>21</div>
        <div className='border border-black h-10 w-70 ml-8'>22</div>
        <div className='border border-black h-10 w-70 ml-8'>23</div>
        <div className='border border-black h-10 w-70 ml-8'>24</div>
        </div>
    </main>
    </>
  )
}

export default App