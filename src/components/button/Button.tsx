
import type { ComponentProps } from "react"

type TVariantColor = "primary" | "secondary" | "danger" | "warning" | "success";

type TButton = ComponentProps<"button"> & { 
    variant?: TVariantColor 
};


export default function Button({ children, variant , style, ...rest }: TButton) {

  return (

    <div>
        <button {...rest} style={{ padding: "4px 12px", borderRadius: "7px" , ...style, ...checkVariant(variant) }} >                                  
            {children}
        </button>   
    </div>
  )
};


function checkVariant (variant?: TVariantColor) {

    if(variant === "primary") {
        return { backgroundColor: "#a0833d", color: "#fff" };
    }
    else if(variant === "secondary") {
        return { backgroundColor: "orange", color: "white" };
    }
    else if(variant === "warning") {
        return { backgroundColor: "yellow", color: "black" };
    }
    else if(variant === "danger") {
        return { backgroundColor: "red", color: "white" };
    }
    else if(variant === "success") {
        return { backgroundColor: "green", color: "white" };
    }
    return{};

}
