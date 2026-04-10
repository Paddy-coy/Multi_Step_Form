import { useRef } from "react"

const FocusInput = () => {

   const inputRef = useRef<HTMLInputElement>(null)

   const focusClick = () => {
      if(inputRef.current) {
         inputRef.current?.focus()
      }
   }

   return <div>
      <input type="text" ref={inputRef} className="border-2 border-green-600"/>

      <button className="bg-blue-600 w-32 p-4 text-white rounded-lg m-4 cursor-pointer" onClick={focusClick}>
        Focus Input 
      </button>
   </div>
}

export default FocusInput