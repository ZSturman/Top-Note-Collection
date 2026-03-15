"use client"

import Header from "./_components/Header";

export default function Home() {

  return (
    <div className="flex flex-col w-full h-full">
      <div>
        <Header />
      </div>
      <div className="flex flex-1 h-full items-center justify-center text-slate-100 bg-slate-600"></div>
    </div>
  );
}
