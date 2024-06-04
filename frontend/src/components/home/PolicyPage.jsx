

const PolicyPage = () => {
  return (
    <div className=" bg-red-700 p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-10">
        <div className="grid grid-cols-1 gap-10 mt-6">
          <div>
            <h1 className="text-3xl font-bold text-black">Policy for Donors</h1>
            <p className="text-gray-800 mt-4">
            You must be below the age of 18 to 55.

            You must weigh more than 110 pounds.

            You must be a person who does not drink alcoholic beverages.

            You must not have mild illnesses, such as a cold or the flu and unmedicated diabetes, anemia, or hypertension (high blood pressure).

            In the past six months, there must be no pregnancy, breast-feeding, and recent menstruation.

            Get a good nights sleep the night before your donation, eat healthy foods and drink extra liquids.

            In accordance with the information listed above, doctors may take responsibility for your health by donating blood. 

            People can donate whole blood every 56 days (8 weeks). This interval gives the body time to replenish lost blood.
            </p>
            <hr className="border-t-2 border-gray-300 mt-4" />
            <p className="mt-2">
              Include additional sections here as needed. You might want to explain the process of donation,
              eligibility criteria, privacy policy regarding the information collected, and so on.
            </p>
          </div>
          <div className="mt-6">
            <button className="bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PolicyPage;