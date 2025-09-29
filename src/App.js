import React, { createContext, useState, Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./Header";
import {Store} from "./store";
import {Ipad} from "./Ipad";
const Home = lazy(() => import("./loadlazy/Home"));
const About = lazy(() => import("./loadlazy/about"));
const Contact = lazy(() => import("./loadlazy/contact"));
export const UserContext = createContext();

function App() {
    const[userName,setUserName]=useState({
        col1 :"store",
        col2:"ipad",
        theme:1,
    });
    return (
        <>
            <UserContext.Provider value={userName}>

                {/*<ChildA/>*/}
                {/* <ChildB/>*/}
                {/*<button onClick={() => setUserName(prev => ({*/}
                {/*    ...prev,*/}
                {/*    theme: !prev.theme   */}
                {/*}))}>*/}
                {/*    Change*/}
                {/*</button>*/}

                {/*<button onClick={()=> setUserName(prev=>({*/}
                {/*    ...userName,*/}
                {/*    theme:!prev.theme*/}
                {/*}))}>Change</button>*/}

                <Header/>

                <Suspense fallback={<h3>Loading Page...</h3>}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/store" element={<Store />} />
                        <Route path="/ipad" element={<Ipad />} />
                    </Routes>
                </Suspense>
                <Store/>
            </UserContext.Provider>
        </>
    );
}

export default App;