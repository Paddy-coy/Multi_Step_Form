type SummaryProps = {
  prevStep: () => void;
  formData: {
    name?: string;
    emailAddress?: string;
    phoneNumber?: string;
    plan?: string;
    addons?: string[];
  };
};

const Summary = ({ prevStep, formData }: SummaryProps) => {

  const addonPrices: Record<string, string> = {
    "Online Service": "+$1/mo",
    "Storage": "+$2/mo",
    "Profile": "+$2/mo"
  };

  return (
    <div>
      <section>
        <h2 className="font-bold text-2xl">
          Finishing Up
        </h2>

        <p className="mb-4">
          Double-check everything looks okay before confirming
        </p>

      
        <div className="flex justify-between items-center bg-gray-100 p-4 w-full">
          <div>
            <p className="font-semibold">
              {formData.plan} (Monthly)
            </p>

            <p className="hover:underline text-blue-800 cursor-pointer">
              Change
            </p>
          </div>

          <p className="font-bold">
            $9/mo
          </p>
        </div>

       
        {formData.addons?.map((addon, index) => (
          <div
            key={index}
            className="flex justify-between bg-gray-100 p-4 w-full"
          >
            <span className="font-bold text-sm">{addon}</span>
            <span className="font-bold text-sm">
              {addonPrices[addon]}
            </span>
          </div>
        ))}

       
        <div className="flex justify-between items-center mt-10 w-full">
          <span>Total (per month)</span>
          <span className="font-bold text-blue-600 text-lg">
            $12/mo
          </span>
        </div>

      </section>


      <div className="mt-6 flex justify-between w-full">
        <button
          type="button"
          onClick={prevStep}
          className="text-gray-500 cursor-pointer"
        >
          Go Back
        </button>

        <button className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer">
          Confirm
        </button>
      </div>
    </div>
  );
};

export default Summary;