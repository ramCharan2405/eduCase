import React, { useState } from "react";

function App() {
  const [page, setPage] = useState(1);
  const totalPages = 4;

  const [userData, setUserData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: "",
    profilePicture: ""
  });

  
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: ""
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const goPrev = () => {
    if (page > 1) setPage(page - 1);
  };

  const goNext = () => {
    if (page < totalPages) setPage(page + 1);
  };
  
  const goHome = () => {
    setPage(1); 
  };
  
  const CreateAccount = () => {
    setPage(3); 
  };
  
  const SignIn = () => {
    setPage(2); 
  };

  
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRadioChange = (value) => {
    setFormData(prev => ({
      ...prev,
      isAgency: value
    }));
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    setUserData(formData);
    setPage(4); 
  };

  const handleLogin = (e) => {
    e.preventDefault();
    
    setPage(5); 
  };

  
  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserData(prev => ({
          ...prev,
          profilePicture: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  
  const defaultProfilePicture = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23D1D5DB'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";

  
  const displayData = {
    fullName: userData.fullName || "Marry Doe",
    email: userData.email || "Marry@gmail.com",
    phoneNumber: userData.phoneNumber || "+91 1234567890",
    companyName: userData.companyName || "Tech Company",
    isAgency: userData.isAgency || "No",
    profilePicture: userData.profilePicture || defaultProfilePicture
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white gap-6">
    
      <div className="w-[370px] min-h-[80vh] bg-gray-50 shadow-md rounded-lg p-6 flex flex-col justify-start">
        
       
        {page === 1 && (
          <div className="relative flex flex-col justify-between h-full">

            <div className="flex justify-center mt-8">
              
            </div>


            <div className=" flex flex-col items-start justify-end text-center h-[70vh] ">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome to PopX
              </h1>
              <p className="text-gray-500 text-lg mb-6 text-left  ">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, perferendis.
              </p>

              <div className="space-y-3">
                <button onClick={CreateAccount} className=" w-full py-3 rounded-md bg-violet-600 hover:bg-violet-700 text-white font-semibold transition cursor-pointer">
                  Create Account
                </button>
                <button onClick={SignIn} className="w-full py-3 rounded-md bg-purple-200 text-purple-800 font-semibold hover:bg-purple-300 transition cursor-pointer">
                  Already Registered? Login
                </button>
              </div>
            </div>
          </div>
        )}

        {page === 2 && (
          <div className="text-left">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Signin to your PopX account
            </h1>
            <p className="text-gray-500 text-sm mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            </p>

            <form className="space-y-4" onSubmit={handleLogin}>
              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  placeholder="Enter email address"
                  className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={loginData.password}
                  onChange={handleLoginChange}
                  placeholder="Enter password"
                  className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-md  bg-violet-600 hover:bg-violet-700 text-white cursor-pointer"
              >
                Login
              </button>
            </form>
          </div>
        )}

 
        {page === 3 && (
          <div className="text-left">
            <h1  className=" text-2xl font-bold text-gray-900 mb-6">
              Create your PopX account
            </h1>

            <form className="space-y-4" onSubmit={handleCreateAccount}>
              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleFormChange}
                  placeholder="Enter full name"
                  required
                  className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Phone number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleFormChange}
                  placeholder="Enter phone number"
                  required
                  className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Email address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  placeholder="Enter email"
                  required
                  className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleFormChange}
                  placeholder="Enter password"
                  required
                  className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Company name
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleFormChange}
                  placeholder="Enter company name"
                  className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">
                  Are you an Agency? <span className="text-red-500">*</span>
                </p>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      name="agency" 
                      value="yes" 
                      checked={formData.isAgency === "yes"}
                      onChange={() => handleRadioChange("yes")}
                      required
                      className="text-violet-600" 
                    />
                    Yes
                  </label>
                  <label className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      name="agency" 
                      value="no" 
                      checked={formData.isAgency === "no"}
                      onChange={() => handleRadioChange("no")}
                      required
                      className="text-violet-600" 
                    />
                    No
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-md bg-violet-600 hover:bg-violet-700 text-white font-semibold"
              >
                Create Account
              </button>
            </form>
          </div>
        )}

        
        {page === 4 && (
          <div className="text-left">
            <h1 className="text-xl font-bold text-gray-900 mb-6">
              Account Settings
            </h1>

            <div className="bg-gray-100 p-4 rounded-md flex items-center gap-4 mb-4 relative">
              <div className="relative">
                <img
                  src={displayData.profilePicture}
                  alt="profile"
                  className="w-16 h-16 rounded-full object-cover bg-gray-200"
                />
                <label 
                  htmlFor="profile-upload" 
                  className="absolute bottom-0 right-0 w-5 h-5 bg-violet-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-violet-700 transition"
                  title="Upload profile picture"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" className="w-3 h-3">
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                  </svg>
                </label>
                <input
                  id="profile-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePictureChange}
                  className="hidden"
                />
              </div>
              <div>
                <p className="font-bold text-gray-800">{displayData.fullName}</p>
                <p className="text-gray-600 text-sm">{displayData.email}</p>
              </div>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
              Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
              Erat, Sed Diam
            </p>
          </div>
        )}


        

      </div>
      

     
      <div className="flex items-center justify-center gap-6 pt-4  w-[370px]">
      
        <button onClick={goHome} className="text-gray-500 hover:text-gray-700 cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
            className="w-5 h-5"
          >
            <path d="M3 9.75L12 3l9 6.75V21a.75.75 0 01-.75.75h-5.25v-6h-6v6H3.75A.75.75 0 013 21V9.75z" />
          </svg>
        </button>

   
        <button
          onClick={goPrev}
          className="text-gray-500 hover:text-gray-700 disabled:opacity-40 cursor-pointer"
          disabled={page === 1}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            className="w-5 h-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

      
        <span className="text-sm text-gray-600">
          {page} of {totalPages}
        </span>

  
        <button
          onClick={goNext}
          className="text-gray-500 hover:text-gray-700 disabled:opacity-40 cursor-pointer"
          disabled={page === totalPages}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            className="w-5 h-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default App;