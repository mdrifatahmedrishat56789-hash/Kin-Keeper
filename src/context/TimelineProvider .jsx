'use client'
import React, { createContext, useState } from 'react'

export const TimelineContext = createContext()

const TimelineProvider  = ({children}) => {
    const [timelineFriend, setTimeLineFriend] = useState([])
    const data ={
        timelineFriend, 
        setTimeLineFriend
    }
  return (
    
    <TimelineContext.Provider value={data}>
        {children}
    </TimelineContext.Provider>
  )
}

export default TimelineProvider 