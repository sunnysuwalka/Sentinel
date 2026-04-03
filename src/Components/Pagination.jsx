import React from 'react'

const Pagination = ({totalCards,activeIndex}) => {
  return (
    <div className='flex items-center justify-center gap-3 py-4'>
      {Array.from({length: totalCards}) .map((_, index) => (
        <div
          key={index}
          className={`w-2 h-2 rounded-full transition-all duration-300 ${
            index === activeIndex ? 'bg-gray-500': 'bg-transparent border border-gray-300'
          }`}
        />
      ))}
    </div>
  )
}

export default Pagination
