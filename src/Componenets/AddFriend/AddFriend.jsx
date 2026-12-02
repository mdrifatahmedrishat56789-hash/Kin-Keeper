import React from 'react'

const AddFriend = () => {

  return (
    <div>
            <div className="min-h-screen bg-base-100 px-4 py-10">

      
      <div className="text-center max-w-xl mx-auto mb-8">
        <h1 className="text-2xl font-bold text-base-content">
          Friends to keep close in your life
        </h1>

        <p className="text-xs text-base-content/60 mt-2">
          Your personal shelf of meaningful connections. Browse, tend, and nurture <br></br>  the
relationships that matter most.
        </p>

        <button className="btn bg-[#244d3f] text-white btn-sm mt-4">
          + Add a Friend
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto">

        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body items-center p-5">
            <h2 className="text-2xl text-[#244d3f] font-bold">10</h2>
            <p className="text-xs text-base-content/60">
              Total Friends
            </p>
          </div>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body items-center p-5">
            <h2 className="text-2xl text-[#244d3f] font-bold">3</h2>
            <p className="text-xs text-base-content/60">
              On Track
            </p>
          </div>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body items-center p-5">
            <h2 className="text-2xl text-[#244d3f] font-bold">6</h2>
            <p className="text-xs text-base-content/60">
              Need Attention
            </p>
          </div>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body items-center p-5">
            <h2 className="text-2xl text-[#244d3f] font-bold">12</h2>
            <p className="text-xs text-base-content/60">
              Interactions This Month
            </p>
          </div>
        </div>

      </div>
    </div>
    </div>
  )
}

export default AddFriend