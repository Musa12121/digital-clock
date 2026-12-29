import { useEffect, useState } from "react";

export default function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    let timer = setInterval(() => setTime(new Date()), 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="h-screen flex justify-center items-center bg-[#EAE7DF]">
      <div className="flex items-center gap-5 text-xl sm:text-2xl md:text-5xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-mono">
        <span className="bg-[#262624] text-white rounded-2xl font-700 p-9 ">
          {time.getHours().toString().padStart(2, "0")}
        </span>
        <span className="bg-[#262624] text-white rounded-2xl font-700 p-9">{time.getMinutes().toString().padStart(2, "0")}</span>
        <span className="bg-[#262624] text-white rounded-2xl font-700 p-9">{time.getSeconds().toString().padStart(2, "0")}</span>
      </div>
    </div>
  );
}
