

const Profile = () => {
  return (
    <>
        <div className=' p-7'>
            <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 items-center"> 
                <UserProfile />
                <div className="">
                    {/* for register */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                      <h2 className="font-semibold text-lg">My xPay accounts</h2>
                      <div className="mt-4">
                        <div className="flex items-center justify-between">
                          <p className="text-gray-500">Active account</p>
                          <p className="text-green-500">8403 5600 8084 4525</p>
                        </div>
                        <button className="btn bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded">
                          Block Account
                        </button>
                        <hr className="my-4 border-t border-gray-200" />
                        <div className="flex items-center justify-between">
                          <p className="text-gray-500">Blocked account</p>
                          <p className="text-red-500">7845 3985 2893 9824</p>
                        </div>
                        <button className="btn bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">
                          Unblock account
                        </button>
                      </div>
                    </div>
                    {/* for something */}
                    <div className="bg-white rounded-lg shadow-md p-6 mt-4">
                      <h2 className="font-semibold text-lg">My bills</h2>
                      <div className="mt-4">
                        <div className="flex items-center justify-between">
                          <p className="text-gray-500">Phone bill</p>
                          <p className="text-green-500">Bill paid</p>
                        </div>
                        <hr className="my-4 border-t border-gray-200" />
                        <div className="flex items-center justify-between">
                          <p className="text-gray-500">Internet bill</p>
                          <p className="text-red-500">Not paid</p>
                        </div>
                        <hr className="my-4 border-t border-gray-200" />
                        <div className="flex items-center justify-between">
                          <p className="text-gray-500">House rent</p>
                          <p className="text-green-500">Bill paid</p>
                        </div>
                        <hr className="my-4 border-t border-gray-200" />
                        <div className="flex items-center justify-between">
                          <p className="text-gray-500">Income tax</p>
                          <p className="text-green-500">Bill paid</p>
                        </div>
                      </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

const UserProfile = () => {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col items-center">
          <img
            className="rounded w-70 h-75 shadow-lg"
            src="https://i.pinimg.com/236x/4b/dc/f9/4bdcf9757ace5c32e0120cef05731861.jpg"
            alt="Profile"
          />
          <h1 className="mt-4 font-semibold text-lg">My profile</h1>
          <div className="flex w-full justify-between">
            <div></div> {/* Empty div for alignment */}
            <p className="text-gray-500 text-sm">Last login: 27 Aug 2018 14:14</p>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <p className="text-gray-500">Sami Rahman</p>
          </div>
          <hr className="my-4 border-t border-gray-200" />
          <div className="flex items-center justify-between">
            <p className="text-gray-500">+1-856-599-1236</p>
          </div>
          <hr className="my-4 border-t border-gray-200" />
          <div className="flex items-center justify-between">
            <p className="text-blue-500">samirahman002@gmail.com</p>
          </div>
          <hr className="my-4 border-t border-gray-200" />
          <div className="mt-4 flex items-center justify-between">
            <p className="text-gray-500">SMS alerts activation</p>
            <input type="checkbox" className="toggle toggle-primary" />
          </div>
        </div>
        <div className="flex justify-center mt-6">
          <button className="btn bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
            Save
          </button>
        </div>
      </div>
    );
  };

export default Profile