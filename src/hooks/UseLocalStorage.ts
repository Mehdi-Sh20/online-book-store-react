
import { useEffect, useState } from "react"

export function UseLocalStorage<T>(key: string, initialValue: T) {

    const [value, setValue] = useState<T>(() => {
        
        const localSave = localStorage.getItem(key);

        if(localSave != null) {
            return JSON.parse(localSave);
        }
        else {
            return initialValue;
        }
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue] as [typeof value, typeof setValue];
};
