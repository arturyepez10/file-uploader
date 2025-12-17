"use client";

export const Header = () => {

  return (
    <header>
      <nav className="flex max-w-full items-center justify-between p-6 lg:px-8">
        <div className="flex">
          <a href="#" className="-m-1.5 p-1.5">
            <span className="sr-only">Hearsay</span>
            <img src="/hearsay-logo.svg" alt="" className="h-10 w-auto"/>
          </a>
        </div>

        <div className="flex">
          <span>Case Details</span>
        </div>
        
        <div className="flex">
          <button className="bg-(--action-color) hover:bg-(--action-hover-color) transition duration-150 text-white font-bold py-2 px-4 border border-blue-700 rounded">
            Exit Case
          </button>
        </div>
      </nav>
    </header>
  )
}