import React from 'react';
import policy from "../../assets/images/policy.jpg";

const PolicyPage = () => {
  return (
    <div className=" px-12 lg:px-32 py-10 bg-red-700 text-white">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-2">
        <div className=" flex items-center justify-center">
          <img
            src={policy}
            alt="Policy image"
            className=" object-cover h-96 w-full"
          />
        </div>
        <div className="grid grid-cols-1 gap-10 mt-6">
          <div>
            <h1 className="text-3xl font-bold">Policy for Donors</h1> <br />
            <ul className="mt-4 space-y-4">
              <li className="list-disc">You must be below the age of 18 to 55.</li>
              <li className="list-disc">You must weigh more than 110 pounds.</li>
              <li className="list-disc">You must be a person who does not drink alcoholic beverages.</li>
              <li className="list-disc">You must not have mild illnesses, such as a cold or the flu, and unmedicated diabetes, anemia, or hypertension (high blood pressure).</li>
              <li className="list-disc">In the past six months, there must be no pregnancy, breast-feeding, and recent menstruation.</li>
              <li className="list-disc">Get a good night's sleep the night before your donation, eat healthy foods and drink extra liquids.</li>
              <li className="list-disc">In accordance with the information listed above, doctors may take responsibility for your health by donating blood.</li>
              <li className="list-disc">People can donate whole blood every 56 days (8 weeks). This interval gives the body time to replenish lost blood.</li>
            </ul>

            <div className="mt-6">
              <button className="bg-white text-black font-bold py-2 px-4 rounded hover:bg-white-700">
                Donate Now
              </button>
            </div>
          </div>
        </div>
    </div>
    <div className="">
    <hr className="border-t-2 border-gray-300 mt-4" /> <br />
      <h1 className="text-3xl font-bold ">Privacy Policy</h1>
      <ul className="mt-2">
        <li>
        This Privacy Policy describes how customers who visit and interact with donateblood, our blood bank management system, have their personal information collected, used, disclosed, and protected. Our commitment is to safeguarding and maintaining your privacy. You agree to be bound by the terms and policies outlined in this Privacy Policy by using or accessing our website.
        </li> <br />
        <h2 className="text-3xl font-bold "> Donator Privacy</h2>
        <li> 
        When you register as a blood donor or make a blood donation on our website, we may collect personal information about you that includes your name, email address, contact information, blood type, location, and other relevant facts. Giving this information is optional, and by giving it to us, you agree to our using it as described in this privacy policy.
        </li><br />
        <h2 className="text-3xl font-bold "> Log Data Privacy</h2>
        <li>
        We enable blood donations and link blood donors with those in need by using the private information you supply. This entails providing capacity recipients with access to relevant donor records in order to facilitate efficient communication and collaboration.
        </li> <br />
      </ul>
    </div>
    </div>
  );
};

export default PolicyPage;