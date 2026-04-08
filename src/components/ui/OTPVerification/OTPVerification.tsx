import { useState, useEffect } from 'react';

const OTPVerification = ({ email, onVerify, onResend }: any) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);

  // Timer logic for Resend OTP
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(timer - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (element: any, index: number) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // ઓટોમેટિક નેક્સ્ટ બોક્સ પર ફોકસ કરવા માટે
    if (element.nextSibling && element.value !== "") {
      element.nextSibling.focus();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Verify your Email</h2>
      <p className="text-gray-500 text-center mb-8">
        We've sent a 6-digit code to <span className="font-semibold text-gray-800 dark:text-gray-200">{email}</span>
      </p>

      <div className="flex gap-2 mb-8">
        {otp.map((data, index) => (
          <input
            key={index}
            type="text"
            maxLength={1}
            className="w-12 h-14 text-center text-2xl font-bold border-2 rounded-lg focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition-all dark:bg-gray-800 dark:border-gray-700 dark:text-white"
            value={data}
            onChange={(e) => handleChange(e.target, index)}
            onFocus={(e) => e.target.select()}
          />
        ))}
      </div>

      <button
        onClick={() => onVerify(otp.join(''))}
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors mb-4"
      >
        Verify Account
      </button>

      <div className="text-sm text-gray-500">
        Didn't receive the code?{' '}
        {timer > 0 ? (
          <span className="text-blue-600 font-medium">Resend in {timer}s</span>
        ) : (
          <button onClick={onResend} className="text-blue-600 font-bold hover:underline">
            Resend Now
          </button>
        )}
      </div>
    </div>
  );
};

export default OTPVerification;