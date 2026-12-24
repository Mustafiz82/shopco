"use client"

import { usePathname } from "next/navigation";

const HideComponent = ({children}) => {

    const pathname = usePathname()


    
  

    return (
        <div>

            {
                pathname.includes("admin") || pathname.includes("dashboard") ? <></> : children
            }
         
        </div>
    );
};

export default HideComponent;