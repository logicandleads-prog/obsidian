// import type React from "react";
// import type { FC } from "react";

// interface InputProps {
//   type?: "text" | "number" | "email" | "password" | "date" | "time" | string;
//   id?: string;
//   name?: string;
//   placeholder?: string;
//   value?: string | number;
//   onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   className?: string;
//   min?: string;
//   max?: string;
//   step?: number;
//   disabled?: boolean;
//   success?: boolean;
//   error?: boolean;
//   hint?: string;
// }

// const Input: FC<InputProps> = ({
//   type = "text",
//   id,
//   name,
//   placeholder,
//   value,
//   onChange,
//   className = "",
//   min,
//   max,
//   step,
//   disabled = false,
//   success = false,
//   error = false,
//   hint,
// }) => {
//   let inputClasses = ` h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3  dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 ${className}`;

//   if (disabled) {
//     inputClasses += ` text-gray-500 border-gray-300 opacity-40 bg-gray-100 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700 opacity-40`;
//   } else if (error) {
//     inputClasses += `  border-error-500 focus:border-error-300 focus:ring-error-500/20 dark:text-error-400 dark:border-error-500 dark:focus:border-error-800`;
//   } else if (success) {
//     inputClasses += `  border-success-500 focus:border-success-300 focus:ring-success-500/20 dark:text-success-400 dark:border-success-500 dark:focus:border-success-800`;
//   } else {
//     inputClasses += ` bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700 dark:text-white/90  dark:focus:border-brand-800`;
//   }

//   return (
//     <div className="relative">
//       <input
//         type={type}
//         id={id}
//         name={name}
//         placeholder={placeholder}
//         value={value}
//         onChange={onChange}
//         min={min}
//         max={max}
//         step={step}
//         disabled={disabled}
//         className={inputClasses}
//       />

//       {hint && (
//         <p
//           className={`mt-1.5 text-xs ${
//             error
//               ? "text-error-500"
//               : success
//               ? "text-success-500"
//               : "text-gray-500"
//           }`}
//         >
//           {hint}
//         </p>
//       )}
//     </div>
//   );
// };

// export default Input;

import type React from "react";
import { FC, useReducer, useEffect, useCallback } from "react";
// import { validate } from "./../../form/util/validators";
import { validate, Validator } from "./../../form/util/validators";
// ─── Types ────────────────────────────────────────────────────────────────────

interface InputProps {
  element?: "input" | "textarea";

  id: string;
  type?: "text" | "number" | "email" | "password" | "date" | "time" | string;
  name?: string;
  placeholder?: string;
  rows?: number;
  min?: string;
  max?: string;
  step?: number;
  disabled?: boolean;
  style?: React.CSSProperties;

  label?: string;
  errorText?: string;
  hint?: string;

  validators?: Validator[];
  initialValue?: string;
  initialValid?: boolean;

  success?: boolean;
  error?: boolean;
  className?: string;
  children?: React.ReactNode;

  // 🔥 NEW: custom formatter support
  formatValue?: (value: string) => string;

  onInput: (id: string, value: string, isValid: boolean) => void;
}

// ─── Reducer ──────────────────────────────────────────────────────────────────

interface InputState {
  value: string;
  isValid: boolean;
  isTouched: boolean;
}

type InputAction =
  | { type: "CHANGE"; val: string; validators: Validator[] }
  | { type: "TOUCH" };

const inputReducer = (state: InputState, action: InputAction): InputState => {
  switch (action.type) {
    case "CHANGE":
      return {
        ...state,
        value: action.val,
        isValid: validate(action.val, action.validators),
      };
    case "TOUCH":
      return { ...state, isTouched: true };
    default:
      return state;
  }
};

// ─── Component ────────────────────────────────────────────────────────────────

const InputField: FC<InputProps> = ({
  element = "input",
  id,
  type = "text",
  name,
  placeholder,
  rows = 3,
  min,
  max,
  step,
  disabled = false,
  style,
  label,
  errorText,
  hint,
  validators = [],
  initialValue = "",
  initialValid = false,
  success = false,
  error: externalError = false,
  className = "",
  onInput,
  children,
  formatValue,
}) => {
  const [inputState, dispatch] = useReducer(inputReducer, {
    value: initialValue,
    isTouched: false,
    isValid: initialValid,
  });

  const { value, isValid, isTouched } = inputState;

  // ─── Sanitize Input ─────────────────────────────────────────────────────────

  const sanitizeValue = useCallback(
    (val: string) => {
      if (formatValue) return formatValue(val);

      if (type === "number") return val.replace(/\D/g, "");
      // ફોન નંબર માટે ફક્ત આંકડા જ રાખવા
      if (id === "phone" || type === "tel")
        return val.replace(/\D/g, "").slice(0, 15);

      return val;
    },
    [type, id, formatValue],
  );

  // ─── Handlers ──────────────────────────────────────────────────────────────

  const changeHandler = useCallback(
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const cleanedValue = sanitizeValue(event.target.value);

      dispatch({
        type: "CHANGE",
        val: cleanedValue,
        validators: validators,
      });
    },
    [sanitizeValue, validators],
  );

  const touchHandler = useCallback(() => {
    dispatch({ type: "TOUCH" });
  }, []);

  // ─── Send Data Up (Optimized) ───────────────────────────────────────────────

  useEffect(() => {
    onInput(id, value, isValid);
  }, [id, value, isValid, onInput]);

  // ─── UI Logic ──────────────────────────────────────────────────────────────

  const showError = externalError || (!isValid && isTouched);

  const baseClasses = [
    "h-11 w-full flex-1 rounded-lg border appearance-none px-4 py-2.5 text-sm transition-all",
    "shadow-theme-xs placeholder:text-gray-400",
    "focus:outline-none focus:ring-2",
    "bg-white dark:bg-gray-900",
    children ? "pr-12" : "",
    className,
  ].join(" ");

  let stateClasses = "";

  if (disabled) {
    stateClasses =
      "text-gray-500 border-gray-300 opacity-40 bg-gray-100 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700";
  } else if (showError) {
    stateClasses =
      "border-error-500 focus:border-error-300 focus:ring-error-500/20";
  } else if (success) {
    stateClasses =
      "border-success-500 focus:border-success-300 focus:ring-success-500/20";
  } else {
    stateClasses =
      "text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700 dark:text-white/90";
  }

  const inputClasses = `${baseClasses} ${stateClasses}`;

  const hintColor = showError
    ? "text-error-500"
    : success
      ? "text-success-500"
      : "text-gray-500";

  // ─── Render ────────────────────────────────────────────────────────────────

  return (
    <div
      className={`custom-form-control ${
        showError ? "custom-form-control--invalid" : ""
      }`}
    >
      {label && <label htmlFor={id}>{label}</label>}

      <div className="relative w-full flex items-center">
        {element === "textarea" ? (
          <textarea
            id={id}
            name={name}
            rows={rows}
            placeholder={placeholder}
            value={value}
            onChange={changeHandler}
            onBlur={touchHandler}
            disabled={disabled}
            className={inputClasses}
            style={style}
          />
        ) : (
          <input
            id={id}
            type={type}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={changeHandler}
            onBlur={touchHandler}
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            className={inputClasses}
            style={style}
          />
        )}

        {children && (
          <div className="absolute right-3 flex items-center justify-center">
            {children}
          </div>
        )}
      </div>

      {showError && errorText && (
        <p className={`mt-1.5 text-xs ${hintColor}`}>{errorText}</p>
      )}

      {hint && !showError && (
        <p className={`mt-1.5 text-xs ${hintColor}`}>{hint}</p>
      )}
    </div>
  );
};

export default InputField;

// import type React from "react";
// import type { FC } from "react";
// import { useReducer, useEffect } from "react";
// import { validate } from "./../../form/util/validators";
// // import "./Input.css";

// // ─── Types ────────────────────────────────────────────────────────────────────

// interface Validator {
//   type: string;
//   // val?: number | string;
//   value?: string;
// }

// interface InputProps {
//   // Layout
//   element?: "input" | "textarea";

//   // Input attrs
//   id: string;
//   type?: "text" | "number" | "email" | "password" | "date" | "time" | string;
//   name?: string;
//   placeholder?: string;
//   rows?: number;
//   min?: string;
//   max?: string;
//   step?: number;
//   disabled?: boolean;
//   style?: React.CSSProperties;

//   // Label & hint
//   label?: string;
//   errorText?: string;
//   hint?: string;

//   // Validation state
//   validators?: Validator[];
//   initialValue?: string;
//   initialValid?: boolean;

//   // Styling variants
//   success?: boolean;
//   error?: boolean;
//   className?: string;
//   children?: React.ReactNode;

//   // Callback
//   onInput: (id: string, value: string, isValid: boolean) => void;
// }

// // ─── Reducer ──────────────────────────────────────────────────────────────────

// interface InputState {
//   value: string;
//   isValid: boolean;
//   isTouched: boolean;
// }

// type InputAction =
//   | { type: "CHANGE"; val: string; validators: Validator[] }
//   | { type: "TOUCH" };

// const inputReducer = (state: InputState, action: InputAction): InputState => {
//   switch (action.type) {
//     case "CHANGE":
//       return {
//         ...state,
//         value: action.val,
//         isValid: validate(action.val, action.validators),
//       };
//     case "TOUCH":
//       return { ...state, isTouched: true };
//     default:
//       return state;
//   }
// };

// // ─── Component ────────────────────────────────────────────────────────────────

// const InputField: FC<InputProps> = ({
//   element = "input",
//   id,
//   type = "text",
//   name,
//   placeholder,
//   rows = 3,
//   min,
//   max,
//   step,
//   disabled = false,
//   style,
//   label,
//   errorText,
//   hint,
//   validators = [],
//   initialValue = "",
//   initialValid = false,
//   success = false,
//   error: externalError = false,
//   className = "",
//   onInput,
//   children,
// }) => {
//   const [inputState, dispatch] = useReducer(inputReducer, {
//     value: initialValue,
//     isTouched: false,
//     isValid: initialValid,
//   });

//   const { value, isValid, isTouched } = inputState;

//   // Bubble value + validity up to parent form
//   useEffect(() => {
//     onInput(id, value, isValid);
//   }, [id, value, isValid, onInput]);

//   const changeHandler = (
//     event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
//   ) => {
//     dispatch({ type: "CHANGE", val: event.target.value, validators });
//   };

//   const touchHandler = () => {
//     dispatch({ type: "TOUCH" });
//   };

//   // ─── Determine if we show the error state ──────────────────────────────────
//   const showError = externalError || (!isValid && isTouched);

//   // ─── Build class string ────────────────────────────────────────────────────
//   const baseClasses = [
//     "h-11 w-full flex-1 rounded-lg border appearance-none px-4 py-2.5 text-sm transition-all",
//     "shadow-theme-xs placeholder:text-gray-400",
//     "focus:outline-none focus:ring-2",
//     "bg-white dark:bg-gray-900", // 🔥 IMPORTANT: avoid bg-transparent
//     "autofill:bg-white dark:autofill:bg-gray-900", // Tailwind plugin (optional)
//     children ? "pr-12" : "",
//     className,
//   ].join(" ");

//   let stateClasses = "";

//   if (disabled) {
//     stateClasses =
//       "text-gray-500 border-gray-300 opacity-40 bg-gray-100 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700";
//   } else if (showError) {
//     stateClasses =
//       "border-error-500 focus:border-error-300 focus:ring-error-500/20 dark:text-error-400 dark:border-error-500 dark:focus:border-error-800";
//   } else if (success) {
//     stateClasses =
//       "border-success-500 focus:border-success-300 focus:ring-success-500/20 dark:text-success-400 dark:border-success-500 dark:focus:border-success-800";
//   } else {
//     stateClasses =
//       "bg-white dark:bg-gray-900 text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700 dark:text-white/90 dark:focus:border-brand-800";
//   }

//   const inputClasses = `${baseClasses} ${stateClasses}`;

//   // ─── Hint / error text colour ──────────────────────────────────────────────
//   const hintColor = showError
//     ? "text-error-500"
//     : success
//       ? "text-success-500"
//       : "text-gray-500";

//   // ─── Render ────────────────────────────────────────────────────────────────
//   return (
//     <div
//       className={`custom-form-control ${
//         showError ? "custom-form-control--invalid" : ""
//       }`}
//     >
//       {label && <label htmlFor={id}>{label}</label>}

//       {/* <div className="relative w-full flex items-center"> */}
//       <div className="relative w-full flex items-center">
//         {element === "textarea" ? (
//           <textarea
//             id={id}
//             name={name}
//             rows={rows}
//             placeholder={placeholder}
//             value={value}
//             onChange={changeHandler}
//             onBlur={touchHandler}
//             disabled={disabled}
//             className={inputClasses}
//             style={style}
//           />
//         ) : (
//           <input
//             id={id}
//             type={type}
//             name={name}
//             placeholder={placeholder}
//             value={value}
//             onChange={changeHandler}
//             onBlur={touchHandler}
//             min={min}
//             max={max}
//             step={step}
//             disabled={disabled}
//             className={inputClasses}
//             style={style}
//           />
//         )}

//         {children && (
//           <div className="absolute right-3 flex items-center justify-center">
//             {children}
//           </div>
//         )}
//       </div>

//       {/* Validation error from reducer */}
//       {showError && errorText && (
//         <p className={`mt-1.5 text-xs ${hintColor}`}>{errorText}</p>
//       )}

//       {/* Static hint (only shown when no error) */}
//       {hint && !showError && (
//         <p className={`mt-1.5 text-xs ${hintColor}`}>{hint}</p>
//       )}
//     </div>
//   );
// };

// export default InputField;
