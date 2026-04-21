"use client";
import { useRouter } from "next/navigation";
import React from "react";

const Banner = () => {
  const router = useRouter();
  const handleBtn = () => {
    const password = prompt("Enter your password");
    if (password == "1234") {
      console.log(router);
      router.push("/dashboard");
    }
  };
  return (
    <div className="text-center space-y-5 bg-linear-60 from-sky-200 to-sky-700 text-black p-10 rounded-2xl">
      <h2 className="text-4xl font-bold">Welcome to Dev-Story</h2>
      <button
        onClick={handleBtn}
        className="p-2 text-white bg-amber-500 cursor-pointer hover:bg-green-300 duration-200"
      >
        Share-Story
      </button>
    </div>
  );
};

export default Banner;
