"use client";

import { Button } from "./button";

export const Header = () => {

  return (
    <header className="h-[10%]">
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
          <Button 
            label="Exit Case"
            onClick={() => { console.log("Exit Case clicked") }}
          />
        </div>
      </nav>
    </header>
  )
}