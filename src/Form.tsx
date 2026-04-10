import { useState } from 'react';
import formImage from './images/bg-sidebar-desktop.svg';
import { useForm } from "react-hook-form";
import Select from "./Select"
import AddOns from './Addons';
import Summary from './Summary';




type FormData = {
  name: string;
  emailAddress: string;
  phoneNumber: string;
};

const Form = () => {
  const { handleSubmit, register, formState: { errors } } = useForm<FormData>();

  const [step, setStep] = useState(1);

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const steps = [
    { number: 1, title: "YOUR INFO" },
    { number: 2, title: "SELECT PLAN" },
    { number: 3, title: "ADD-ONS" },
    { number: 4, title: "SUMMARY" }   
  ];

  const [formData, setFormData] = useState<Partial<FormData & { plan?: string; addons?: string[] }>>({});

  const onSubmit = (data: FormData) => {
    console.log(data);
    setFormData(data);
    nextStep();
  };

  return (
    <main className="bg-[#D4D2D5] min-h-screen flex items-center justify-center">
      <section className="bg-white w-full max-w-4xl rounded-md flex flex-col md:flex-row p-4 gap-6">

      
        <div className="relative h-64 md:h-auto md:w-1/3">
          <img src={formImage} alt="" className='w-full h-full object-cover rounded-md' />

          <ul className="absolute top-0 left-0 p-6 text-white space-y-6">
            {steps.map((item) => (
              <li key={item.number} className="flex items-center gap-4">
                <span className={`border rounded-full w-8 h-8 flex items-center justify-center 
                  ${step === item.number ? "bg-white text-black" : "border-white"}`}>
                  {item.number}
                </span>

                <div>
                  <p className="text-xs opacity-70">
                    STEP {item.number}
                  </p>
                  <p className="text-sm font-medium">
                    {item.title}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

      
        <div className="flex flex-col justify-center flex-1 px-4 md:px-8 md:ms-10">

         
          {step === 1 && (
            <>
              <h2 className="text-2xl font-bold">Personal Info</h2>
              <p>Please provide your name, email address, and phone number.</p>

              <form onSubmit={handleSubmit(onSubmit)} className='mt-4'>

                <label className='font-bold block mb-2'>Name:</label>
                <input
                  type="text"
                  placeholder='e.g. Stephen King'
                  className='border-2 w-full md:w-96 p-2 mb-2'
                  {...register("name", {
                    required: "Name is required",
                    minLength: {
                      value: 6,
                      message: "Name must be at least 6 characters"
                    }
                  })}
                />
                <p className='text-red-600 mb-4'>{errors.name?.message}</p>

                <label className='font-bold block mb-2'>Email Address:</label>
                <input
                  type="email"
                  placeholder='e.g. stephenking@lorem.com'
                  className='border-2 w-full md:w-96 p-2 mb-2'
                  {...register("emailAddress", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Invalid email address"
                    }
                  })}
                />
                <p className='text-red-600 mb-4'>{errors.emailAddress?.message}</p>

                <label className='font-bold block mb-2'>Phone Number:</label>
                <input
                  type="tel"
                  placeholder='e.g. +1 234 567 890'
                  className='border-2 w-full md:w-96 p-2 mb-2'
                  {...register("phoneNumber", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[0-9+\s]+$/,
                      message: "Invalid phone number"
                    }
                  })}
                />
                <p className='text-red-600 mb-4'>{errors.phoneNumber?.message}</p>

                <button
                  type='submit'
                  className='rounded-md p-4 text-white bg-[#0A122A] mt-4 cursor-pointer w-full md:w-auto'
                >
                  Next Step
                </button>

              </form>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <Select nextStep={nextStep} prevStep=
            {prevStep} />
          )}

       
          {step === 3 && (
            <div>
              <AddOns nextStep={nextStep} prevStep={prevStep} />
             
            </div>
          )}

       
          {step === 4 && (
            <div>
           <Summary prevStep={prevStep} formData={formData} />
           
            </div>
          )}
   
        </div>

      </section>
    </main>
  );
};

export default Form;