import React from 'react'

const SkillCard = ({wid,skill}) => {
  return (
     <div className="flex items-center gap-3 mt-4">
            <p className="font-medium w-24 mt-2">{skill}</p>
            <div className="w-full bg-green-200 h-2 rounded-full mt-3">
              <div
                className="bg-green-600 h-2 rounded-full"
                style={{ width: `${wid}%` }}
              ></div>
            </div>
          </div>
  )
}

export default SkillCard