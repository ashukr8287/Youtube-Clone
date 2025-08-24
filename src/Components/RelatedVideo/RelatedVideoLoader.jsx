import React, { useEffect } from 'react'

function RelatedVideoLoader() {
      useEffect(()=>{
      window.scrollTo(0,0)
    },[])
  return (
    <div>
        {/* Right: Suggested Videos */}
      <div className="lg:flex-1  lg:mt-0">
        {Array(6)
          .fill(0)
          .map((_, i) => (
            <div key={i} className="flex gap-3 mb-5">
              <div className="w-[150px] h-[90px] bg-gray-300 rounded-lg"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
                <div className="h-3 w-1/2 bg-gray-300 rounded"></div>
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}

export default RelatedVideoLoader