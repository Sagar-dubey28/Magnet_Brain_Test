import React, { useState } from "react";

const signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");

  const handlesubit = (e) => {
    e.preventDefault();
    console.log(name,email,password,gender);
  };
  return (
    <>
      <h1 className=" text-2xl text-center p-2">Signup page</h1>
      <form onSubmit={handlesubit}>
        <div className=" container  min-h-64 w-screen bg-amber-700 text-amber-50 flex flex-col gap-10 justify-center items-center py-4">
          <div className=" flex justify-between ">
            <label htmlFor="">Name :</label>
            <input
              onChange={(e) => {
                setName(e.target.value);
              }}
              value={name}
              type="text"
              className="border-2 ml-10 rounded-xl"
            />
          </div>
          <div className=" flex justify-">
            <label htmlFor="">Email :</label>
            <input onChange={(e) => {
                setEmail(e.target.value);
              }} type="email" className="border-2 ml-10 rounded-xl" />
          </div>
          <div className=" flex justify-between ">
            <label htmlFor="" className="mr-7">
              Password :
            </label>
            <input onChange={(e) => {
                setPassword(e.target.value);
              }} type="password" className="border-2  rounded-xl" />
          </div>
          <div className=" flex justify-between">
            <label htmlFor="">Gender :</label>
            <input onChange={(e) => {
                setGender(e.target.value);
              }} type="text" className="border-2 ml-10 rounded-xl" />
          </div>
          <div>
            {" "}
            <button
              type="submit"
              className="bg-amber-50 px-4 text-black rounded py-2 "
            >
              {" "}
              submit
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default signup;
