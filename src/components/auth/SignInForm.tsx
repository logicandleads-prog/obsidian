// import { useState } from "react";
// import { Link } from "react-router";
// import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "../../icons";
// import Label from "../form/Label";
// import Input from "../form/input/InputField";
// import Checkbox from "../form/input/Checkbox";
// import Button from "../ui/button/Button";

// export default function SignInForm() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [isChecked, setIsChecked] = useState(false);
//   return (
//     <div className="flex flex-col flex-1">
//       <div className="w-full max-w-md pt-10 mx-auto">
//         <Link
//           to="/"
//           className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
//         >
//           <ChevronLeftIcon className="size-5" />
//           Back to dashboard
//         </Link>
//       </div>
//       <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
//         <div>
//           <div className="mb-5 sm:mb-8">
//             <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
//               Sign In
//             </h1>
//             <p className="text-sm text-gray-500 dark:text-gray-400">
//               Enter your email and password to sign in!
//             </p>
//           </div>
//           <div>
//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
//               <button className="inline-flex items-center justify-center gap-3 py-3 text-sm font-normal text-gray-700 transition-colors bg-gray-100 rounded-lg px-7 hover:bg-gray-200 hover:text-gray-800 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10">
//                 <svg
//                   width="20"
//                   height="20"
//                   viewBox="0 0 20 20"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     d="M18.7511 10.1944C18.7511 9.47495 18.6915 8.94995 18.5626 8.40552H10.1797V11.6527H15.1003C15.0011 12.4597 14.4654 13.675 13.2749 14.4916L13.2582 14.6003L15.9087 16.6126L16.0924 16.6305C17.7788 15.1041 18.7511 12.8583 18.7511 10.1944Z"
//                     fill="#4285F4"
//                   />
//                   <path
//                     d="M10.1788 18.75C12.5895 18.75 14.6133 17.9722 16.0915 16.6305L13.274 14.4916C12.5201 15.0068 11.5081 15.3666 10.1788 15.3666C7.81773 15.3666 5.81379 13.8402 5.09944 11.7305L4.99473 11.7392L2.23868 13.8295L2.20264 13.9277C3.67087 16.786 6.68674 18.75 10.1788 18.75Z"
//                     fill="#34A853"
//                   />
//                   <path
//                     d="M5.10014 11.7305C4.91165 11.186 4.80257 10.6027 4.80257 9.99992C4.80257 9.3971 4.91165 8.81379 5.09022 8.26935L5.08523 8.1534L2.29464 6.02954L2.20333 6.0721C1.5982 7.25823 1.25098 8.5902 1.25098 9.99992C1.25098 11.4096 1.5982 12.7415 2.20333 13.9277L5.10014 11.7305Z"
//                     fill="#FBBC05"
//                   />
//                   <path
//                     d="M10.1789 4.63331C11.8554 4.63331 12.9864 5.34303 13.6312 5.93612L16.1511 3.525C14.6035 2.11528 12.5895 1.25 10.1789 1.25C6.68676 1.25 3.67088 3.21387 2.20264 6.07218L5.08953 8.26943C5.81381 6.15972 7.81776 4.63331 10.1789 4.63331Z"
//                     fill="#EB4335"
//                   />
//                 </svg>
//                 Sign in with Google
//               </button>
//               <button className="inline-flex items-center justify-center gap-3 py-3 text-sm font-normal text-gray-700 transition-colors bg-gray-100 rounded-lg px-7 hover:bg-gray-200 hover:text-gray-800 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10">
//                 <svg
//                   width="21"
//                   className="fill-current"
//                   height="20"
//                   viewBox="0 0 21 20"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M15.6705 1.875H18.4272L12.4047 8.75833L19.4897 18.125H13.9422L9.59717 12.4442L4.62554 18.125H1.86721L8.30887 10.7625L1.51221 1.875H7.20054L11.128 7.0675L15.6705 1.875ZM14.703 16.475H16.2305L6.37054 3.43833H4.73137L14.703 16.475Z" />
//                 </svg>
//                 Sign in with X
//               </button>
//             </div>
//             <div className="relative py-3 sm:py-5">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-gray-200 dark:border-gray-800"></div>
//               </div>
//               <div className="relative flex justify-center text-sm">
//                 <span className="p-2 text-gray-400 bg-white dark:bg-gray-900 sm:px-5 sm:py-2">
//                   Or
//                 </span>
//               </div>
//             </div>
//             <form>
//               <div className="space-y-6">
//                 <div>
//                   <Label>
//                     Email <span className="text-error-500">*</span>{" "}
//                   </Label>
//                   <Input placeholder="info@gmail.com" />
//                 </div>
//                 <div>
//                   <Label>
//                     Password <span className="text-error-500">*</span>{" "}
//                   </Label>
//                   <div className="relative">
//                     <Input
//                       type={showPassword ? "text" : "password"}
//                       placeholder="Enter your password"
//                     />
//                     <span
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
//                     >
//                       {showPassword ? (
//                         <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
//                       ) : (
//                         <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
//                       )}
//                     </span>
//                   </div>
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-3">
//                     <Checkbox checked={isChecked} onChange={setIsChecked} />
//                     <span className="block font-normal text-gray-700 text-theme-sm dark:text-gray-400">
//                       Keep me logged in
//                     </span>
//                   </div>
//                   <Link
//                     to="/reset-password"
//                     className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
//                   >
//                     Forgot password?
//                   </Link>
//                 </div>
//                 <div>
//                   <Button className="w-full" size="sm">
//                     Sign in
//                   </Button>
//                 </div>
//               </div>
//             </form>

//             <div className="mt-5">
//               <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
//                 Don&apos;t have an account? {""}
//                 <Link
//                   to="/signup"
//                   className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
//                 >
//                   Sign Up
//                 </Link>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, ShieldCheck } from "lucide-react";
import Label from "../form/Label";
import InputField from "../form/input/InputField";

import { useForm } from "./../../hooks/form-hook";
import { useHttpClient } from "./../../hooks/http-hook";
import { AuthContext } from "./../../context/auth-context";
import {
  VALIDATOR_EMAIL,
  VALIDATOR_MINLENGTH,
} from "./../../components/form/util/validators";

import ErrorModal from "./../../components/ui/ErrorModal/ErrorModal";
import LoadingSpinner from "./../../components/ui/LoadingSpinner/LoadingSpinner";
import { PATHS } from "../../routes/paths";

// ✅ API Response Type
type LoginResponse = {
  userId: string; 
  first_name: string;
  last_name: string;
  email: string;
  phoneNumber: string;
  title: string;
  profile_pic: string;
  token: string;
  role: string;
  permissions: string[];
  requires2FA: boolean;
};

export default function SignInForm() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const { isLoading, error, sendRequest, clearError } = useHttpClient();

  const [isVerifying, setIsVerifying] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [showPassword, setShowPassword] = useState(false);

  const { formState, inputHandler } = useForm(
    {
      email: { value: "", isValid: false },
      password: { value: "", isValid: false },
    },
    false,
  );

  const completeLogin = (data: LoginResponse) => {
    const userData = {
      id: data.userId,
      firstName: data.first_name,
      lastName: data.last_name,
      email: data.email,
      phoneNumber: data.phoneNumber,
      role: data.role,
      permissions: data.permissions || [],
      jobTitle: data.title || null,
      profilePic: data.profile_pic || null,
    };

    auth.login(userData, data.token);

    navigate(PATHS.DASHBOARD.ROOT);
  };

  const authSubmitHandler = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const responseData = await sendRequest<LoginResponse>(
        `${import.meta.env.VITE_API_URL}/users/login`,
        "POST",
        JSON.stringify({
          email: formState.inputs.email!.value,
          password: formState.inputs.password!.value,
        }),
        { "Content-Type": "application/json" },
      );

      if (responseData.requires2FA) {
        setUserEmail(formState.inputs.email!.value);
        setIsVerifying(true);
      } else {
        completeLogin(responseData);
      }
    } catch (err) {
      // http-hook એરર હેન્ડલ કરી લેશે
    }
  };

  const verify2FAHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const responseData = await sendRequest<LoginResponse>(
        `${import.meta.env.VITE_API_URL}/users/verify-2fa`,
        "POST",
        JSON.stringify({ email: userEmail, otp: otp.join("") }),
        { "Content-Type": "application/json" },
      );
      completeLogin(responseData);
    } catch (err) {}
  };

  // OTP Inputs handling
  const handleOtpChange = (val: string, i: number) => {
    if (isNaN(Number(val))) return;
    const newOtp = [...otp];
    newOtp[i] = val.slice(-1);
    setOtp(newOtp);
    if (val && i < 5) document.getElementById(`otp-${i + 1}`)?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0)
      document.getElementById(`otp-${index - 1}`)?.focus();
  };

  return (
    <div className="flex flex-col flex-1 w-full overflow-y-auto lg:w-1/2 no-scrollbar">
      <ErrorModal error={error} onClear={clearError} />
      {isLoading && <LoadingSpinner asOverlay />}

      {!isVerifying ? (
        <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto px-4">
          <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
            <div>
              <div className="mb-5 sm:mb-8">
                <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
                  Sign In
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Enter your email and password to sign in!
                </p>
              </div>
              <div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
                  <button className="inline-flex items-center justify-center gap-3 py-3 text-sm font-normal text-gray-700 transition-colors bg-gray-100 rounded-lg px-7 hover:bg-gray-200 hover:text-gray-800 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M18.7511 10.1944C18.7511 9.47495 18.6915 8.94995 18.5626 8.40552H10.1797V11.6527H15.1003C15.0011 12.4597 14.4654 13.675 13.2749 14.4916L13.2582 14.6003L15.9087 16.6126L16.0924 16.6305C17.7788 15.1041 18.7511 12.8583 18.7511 10.1944Z"
                        fill="#4285F4"
                      />
                      <path
                        d="M10.1788 18.75C12.5895 18.75 14.6133 17.9722 16.0915 16.6305L13.274 14.4916C12.5201 15.0068 11.5081 15.3666 10.1788 15.3666C7.81773 15.3666 5.81379 13.8402 5.09944 11.7305L4.99473 11.7392L2.23868 13.8295L2.20264 13.9277C3.67087 16.786 6.68674 18.75 10.1788 18.75Z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.10014 11.7305C4.91165 11.186 4.80257 10.6027 4.80257 9.99992C4.80257 9.3971 4.91165 8.81379 5.09022 8.26935L5.08523 8.1534L2.29464 6.02954L2.20333 6.0721C1.5982 7.25823 1.25098 8.5902 1.25098 9.99992C1.25098 11.4096 1.5982 12.7415 2.20333 13.9277L5.10014 11.7305Z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M10.1789 4.63331C11.8554 4.63331 12.9864 5.34303 13.6312 5.93612L16.1511 3.525C14.6035 2.11528 12.5895 1.25 10.1789 1.25C6.68676 1.25 3.67088 3.21387 2.20264 6.07218L5.08953 8.26943C5.81381 6.15972 7.81776 4.63331 10.1789 4.63331Z"
                        fill="#EB4335"
                      />
                    </svg>
                    Sign in with Google
                  </button>
                </div>
                <div className="relative py-3 sm:py-5">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200 dark:border-gray-800"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="p-2 text-gray-400 bg-white dark:bg-gray-900 sm:px-5 sm:py-2">
                      Or
                    </span>
                  </div>
                </div>
                <h1 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white">
                  Sign In
                </h1>
                <form onSubmit={authSubmitHandler} className="space-y-5">
                  {/* Email */}
                  <div>
                    <Label>
                      Email<span className="text-red-500">*</span>
                    </Label>
                    <InputField
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      validators={[VALIDATOR_EMAIL()]}
                      onInput={inputHandler}
                      errorText="Please enter a valid email address."
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <Label>
                      Password<span className="text-red-500">*</span>
                    </Label>

                    <div className="relative">
                      <InputField
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        validators={[VALIDATOR_MINLENGTH(6)]}
                        onInput={inputHandler}
                        errorText="Please enter at least 6 characters."
                      >
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="text-gray-500 hover:text-gray-700"
                        >
                          {showPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </InputField>
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    disabled={!formState.isValid || isLoading}
                    className="w-full py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                  >
                    Sign In
                  </button>
                </form>

                {/* Signup */}
                <p className="mt-5 text-center text-gray-600 dark:text-gray-400">
                  Don&apos;t have an account?{" "}
                  <Link to="/signup" className="text-blue-600 hover:underline">
                    Sign Up
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center animate-in fade-in zoom-in duration-300">
          <div className="inline-flex p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl mb-6 ring-1 ring-blue-100 dark:ring-blue-800">
            <ShieldCheck className="text-blue-600 w-10 h-10" />
          </div>
          <h2 className="text-[28px] font-bold text-gray-900 dark:text-white">
            Security Check
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-3 mb-10 leading-relaxed">
            Enter the 2FA code sent to <br />
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {userEmail}
            </span>
          </p>
          <div className="flex justify-between gap-3 mb-10">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                id={`otp-${idx}`}
                type="text"
                maxLength={1}
                value={digit}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                onChange={(e) => handleOtpChange(e.target.value, idx)}
                className="w-full h-16 text-center text-2xl font-bold border-[1.5px] border-gray-200 dark:border-gray-800 rounded-2xl focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 outline-none bg-transparent dark:text-white transition-all shadow-sm"
              />
            ))}
          </div>
          <button
            onClick={verify2FAHandler}
            className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 shadow-2xl shadow-blue-600/30 transition-all active:scale-[0.98] mb-6"
          >
            Verify & Login
          </button>
          <button
            onClick={() => setIsVerifying(false)}
            className="flex items-center justify-center gap-2 w-full text-sm text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> Back to Sign In
          </button>
        </div>
      )}
    </div>
  );
}
