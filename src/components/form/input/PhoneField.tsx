import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useState } from "react";

const PhoneField = ({ id, onInput }: any) => {
  const [value, setValue] = useState<string | undefined>();
  const [touched, setTouched] = useState(false);

  const changeHandler = (val: string | undefined) => {
    setValue(val);

    if (!val) {
      onInput(id, "", false);
      return;
    }

    const valid = isValidPhoneNumber(val);
    onInput(id, val, valid);
  };

  const showError =
    touched && (!value || !isValidPhoneNumber(value));

  return (
    <div className="w-full">
      <label className="block mb-1">
        Phone Number<span className="text-red-500">*</span>
      </label>

      <div
        className={`h-11 flex items-center border rounded-lg px-3 ${
          showError ? "border-red-500" : "border-gray-300"
        }`}
      >
        <PhoneInput
          international
          defaultCountry="IN"
          value={value}
          onChange={changeHandler}
          onBlur={() => setTouched(true)}
          className="flex-1 outline-none text-sm"
        //   style={{"border":"none"}}
        />
      </div>

      {showError && (
        <p className="text-red-500 text-xs mt-1">
          Enter valid phone number
        </p>
      )}
    </div>
  );
};

export default PhoneField;