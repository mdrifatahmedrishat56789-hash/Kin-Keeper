 "use client"
import React from 'react'
import { Pie, PieChart, Tooltip } from 'recharts'


const PiCharts = () => {
  return (
    <div>
        <PieChart
      style={{ width: '100%', height: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }}
      responsive
    >
      <Pie
      data={200}
        dataKey="value"
        cx="50%"
        cy="50%"
        outerRadius="50%"
        fill="#8884d8"
        stroke="white"
      />
      <Pie
      data={100}
        dataKey="value"
        cx="50%"
        cy="50%"
        innerRadius="60%"
        outerRadius="80%"
        fill="#82ca9d"
        stroke="white"
        label
      />
      <Tooltip />
    </PieChart>
    </div>
  )
}

export default PiCharts