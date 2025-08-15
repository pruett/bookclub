interface BookProps {
  title: string
  author: string
  className?: string
}

export function Book({ title, author, className = "" }: BookProps) {
  return (
    <div className={`book-3d-container ${className}`}>
      <div className="book-3d relative w-[280px] h-[400px] transition-transform duration-[600ms] ease-out cursor-pointer lg:w-[240px] lg:h-[340px]">
        {/* Book Front Cover */}
        <div className="absolute inset-0 bg-black border-2 border-white translate-z-[15px]">
          <div className="p-6 h-full flex flex-col justify-center text-white">
            <div className="text-center">
              <div className="text-lg font-bold mb-4">{title}</div>
              <div className="text-sm opacity-80">by {author}</div>
            </div>
          </div>
        </div>

        {/* Book Spine */}
        <div className="absolute w-[30px] h-full bg-black border-2 border-white border-l-0 -right-[30px] rotate-y-90 origin-left"></div>

        {/* Book Back */}
        <div className="absolute inset-0 bg-black border-2 border-white -translate-z-[15px]"></div>
      </div>
    </div>
  )
}