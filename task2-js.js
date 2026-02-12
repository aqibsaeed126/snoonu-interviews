const { useState, useEffect, useRef } = React;
const { createRoot } = ReactDOM;
const { BrowserRouter } = ReactRouterDOM;

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

function useCustomInterval(cb, delay){
  // can useRef for callback
  const [delayTime, setDelayTime] = useState(delay);
  const interval = undefined;
  
  // On mount set Interval , unmount clear interval
  useEffect(()=>{
    interval = setInterval(cb, delayTime);
    
    return ()=>{
      clearInterval(interval);
    }
  }, []);
  
  // On change of delay if undefined/null , clear the interval
  useEffect(()=>{
    // if delay nil then cancel/clear it
    if (!delayTime) {
      clearInterval(interval);
    }
    // if delay changes , cancel old and set new one
    clearInterval(interval);
    interval = setInterval(cb, delayTime);
    
  }, [delayTime]);
  
  
  return [interval, setDelayTime];
}

function App() {
  
  // can setDelay , can also setCallback to update this approach
  const [interval, setDelayTime] = useCustomInterval(callBack, 1000);
 
  function callBack(){
    console.log('Calling Callback')
  }
  
  return (
    <>
      <h2>Hello World</h2>
      <button onClick={()=>setDelayTime(2000)}> Update Timer to 2 Sec </button>
      <button onClick={()=>setDelayTime(undefined)}> Cancel Timer </button>
    </>
  );
}

root.render(
  <>
    <h1>My app</h1>
    <App />
  </>
);
