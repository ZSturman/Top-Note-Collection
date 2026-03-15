import React from "react";
import Dashboard from "./Dashboard";
import QuickNote from "./QuickNote";
import Header from "./Header";

const HomeScreen = () => {
  return (
    <div className="flex flex-col items-stretch justify-center h-full w-screen">
      <Header />
      <QuickNote />
      <div className="flex-1 w-full h-full px-10 pt-10 flex">


      <Dashboard />
      </div>
    </div>
  );
};

export default HomeScreen;
