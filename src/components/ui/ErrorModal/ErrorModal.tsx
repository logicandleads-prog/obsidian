// import React from "react";
// import Modal from "./Modal";
// import Button from "../FormElements/Button";

// type ErrorModalProps = {
//   error: string | null;
//   onClear: () => void;
// };

// const ErrorModal: React.FC<ErrorModalProps> = ({ error, onClear }) => {
//   return (
//     <Modal
//       onCancel={onClear}
//       header="An Error Occurred!"
//       show={!!error}
//       footer={<Button onClick={onClear}>Okay</Button>}
//     >
//       {error && <p className="text-red-500 font-medium">{error}</p>}
//     </Modal>
//   );
// };

// export default ErrorModal;
import React from "react";
import { Modal } from "./../../ui/modal/index";
import Button from "../button/Button";

type ErrorModalProps = {
  error: string | null;
  onClear: () => void;
};

const ErrorModal: React.FC<ErrorModalProps> = ({ error, onClear }) => {
  return (
    <Modal isOpen={!!error} onClose={onClear} className="max-w-md mx-4">
      <div className="flex flex-col">
        
        {/* Header */}
        <div className="px-6 pt-6">
          <h2 className="text-lg font-semibold text-red-600">
            An Error Occurred!
          </h2>
        </div>

        {/* Body */}
        <div className="px-6 py-4">
          {error && (
            <p className="text-gray-700 dark:text-gray-300">{error}</p>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex justify-end">
          <Button onClick={onClear}>Okay</Button>
        </div>

      </div>
    </Modal>
  );
};

export default ErrorModal;