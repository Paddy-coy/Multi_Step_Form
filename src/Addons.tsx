import { useState } from "react";

type AddOnsProps = {
  nextStep: () => void;
  prevStep: () => void;
};

type AddOnKey = "onlineService" | "storage" | "profile";

const addOnsList = [
  {
    key: "onlineService",
    title: "Online service",
    desc: "Access to multiplayer games",
    price: "+$1/mo",
  },
  {
    key: "storage",
    title: "Larger storage",
    desc: "Extra 1TB of cloud save",
    price: "+$2/mo",
  },
  {
    key: "profile",
    title: "Customizable profile",
    desc: "Custom theme on your profile",
    price: "+$2/mo",
  },
];

const AddOns = ({ nextStep, prevStep }: AddOnsProps) => {
  const [addons, setAddons] = useState<Record<AddOnKey, boolean>>({
    onlineService: false,
    storage: false,
    profile: false,
  });

  const handleChange = (key: AddOnKey) => {
    setAddons((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#2F4858]">
        Pick Add-ons
      </h2>

      <p className="mb-6">
        Add-ons help enhance your gaming experience
      </p>

      <section className="space-y-4">
        {addOnsList.map((item) => (
          <div
            key={item.key}
            className={`border-2 p-4 flex justify-between items-center rounded-md cursor-pointer ${
              addons[item.key as AddOnKey]
                ? "border-[#473dff] bg-[#f0f6ff]"
                : "border-gray-300"
            }`}
            onClick={() => handleChange(item.key as AddOnKey)}
          >
          
            <div className="flex items-center gap-4">
              <input
                type="checkbox"
                checked={addons[item.key as AddOnKey]}
                onChange={() => handleChange(item.key as AddOnKey)}
                onClick={(e) => e.stopPropagation()} // 
              />

              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-gray-500">
                  {item.desc}
                </p>
              </div>
            </div>

           
            <div className="font-medium text-[#473dff]">
              {item.price}
            </div>
          </div>
        ))}
      </section>

      <div className="flex justify-between mt-8">
        <button
          type="button"
          onClick={prevStep}
          className="text-gray-500 cursor-pointer"
        >
          Go Back
        </button>

        <button
          type="button"
          onClick={nextStep}
          className="rounded-md p-4 text-white bg-[#0A122A] cursor-pointer"
        >
          Next Step
        </button>
      </div>
    </div>
  );
};

export default AddOns;