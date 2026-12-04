
"use client";

import { TimelineContext } from "@/context/TimelineProvider ";
import { useContext } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "Text", value: 30 },
  { name: "Call", value: 35 },
  { name: "Video", value: 35 },
];

const COLORS = ["#8134EC", "#1B8062", "#174F42"];

const FriendshipAnalytics = () => {

    const { timelineFriend = [] } = useContext(TimelineContext)

    const chartData = [
        {
            name: 'Text',
            value: timelineFriend.filter(
                friend => friend.action === 'text'
            ).length
        },
        {
            name: 'Call',
            value: timelineFriend.filter(
                friend => friend.action === 'call'
            ).length
        },
        {
            name: 'Video',
            value: timelineFriend.filter(
                friend => friend.action === 'video'
            ).length
        },
    ]

    const COLORS = ['#8134EC', '#174F42', '#299B72']
  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <h2 className="text-2xl font-bold text-gray-800 mb-5">
        Friendship Analytics
      </h2>

      <div className="bg-white rounded-lg shadow-sm p-5">

        <p className="text-sm text-gray-600 mb-4">
          By Interaction Type
        </p>

        <div className="w-full h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={65}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>

              <Legend
                
                iconType="circle"
                iconSize={6}
                wrapperStyle={{ fontSize: "10px" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

export default FriendshipAnalytics;
