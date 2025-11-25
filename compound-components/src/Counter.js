import { createContext, useContext, useState } from 'react'
//1- create context
const CounterContext =createContext()

//2-create parent component (will be the context provider)
const Counter = ({children}) => {

    const [count, setCount] = useState(0)
    const increase = () => setCount(count => count + 1)
    const decrease = () => setCount(count => count - 1)

    return (
        <CounterContext.Provider value={{count, increase, decrease}}>
            <span>
                {children}
            </span>
        </CounterContext.Provider>
    )
}
//3- create child components to help implementing this common task of the over all compound component
const Count = () =>{
    const {count} = useContext(CounterContext)
    return (
            <span>{count}</span>
    )
}

const Label = ({children}) =>{
    return (
            <span>{children}</span>
    )
}

const Increase = ({icon}) =>{
    const {increase} = useContext(CounterContext)
    return (
        <button onClick={increase}>{icon}</button>
    )
}

const Decrease = ({icon}) =>{
    const {decrease} = useContext(CounterContext)
    return (
        <button onClick={decrease}>{icon}</button>
    )
}


//4.Add Child components as properties to the parent component (Counter), It is so easy because in js , we can add properties to anything including functions

Counter.Count = Count
Counter.Label = Label
Counter.Increase = Increase
Counter.Decrease = Decrease

export default Counter
     