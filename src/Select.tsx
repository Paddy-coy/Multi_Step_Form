import { useState } from "react";
import iconArcade from './images/icon-arcade.svg';
import iconAdvanced from './images/icon-advanced.svg';
import iconPro from './images/icon-pro.svg';

type SelectProps = {
  nextStep: () => void;
  prevStep: () => void;
};

const Select = ({ nextStep, prevStep }: SelectProps) => {

  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans = [
    { name: "Arcade", icon: iconArcade },
    { name: "Advanced", icon: iconAdvanced },
    { name: "Pro", icon: iconPro }
  ];

  return (
    <main>
      <h2 className="text-2xl font-bold">
        Select Your Plan
      </h2>

      <p className="mb-6">
        You have the option of monthly or yearly billing
      </p>

  
      <section className="flex flex-col md:flex-row gap-4">
        {plans.map((plan) => (
          <div
            key={plan.name}
            onClick={() => setSelectedPlan(plan.name)}
            className={`border-2 p-4 cursor-pointer rounded-md w-full md:w-28
              ${selectedPlan === plan.name ? "border-blue-500 bg-blue-100" : ""}
            `}
          >
            <img src={plan.icon} alt={plan.name} className='mb-5' />

            <p className="font-semibold">
              {plan.name}
            </p>
          </div>
        ))}
      </section>

   
      <div className="mt-10 flex justify-between">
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
          
          className={`px-4 py-2 rounded bg-black text-white
            ${selectedPlan ? "bg-black" : "bg-black cursor-pointer"}
          `}
        >
          Next Step
        </button>
      </div>
    </main>
  );
};

export default Select;