function ApplyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl p-8 w-[450px]">

        <h2 className="text-3xl font-bold mb-6">
          Apply for Job
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="border w-full p-3 rounded mb-4"
        />

        <input
          type="email"
          placeholder="Email"
          className="border w-full p-3 rounded mb-4"
        />

        <input
          type="text"
          placeholder="Resume Link"
          className="border w-full p-3 rounded mb-4"
        />

        <textarea
          rows="4"
          placeholder="Cover Letter"
          className="border w-full p-3 rounded mb-5"
        />

        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="bg-gray-500 text-white px-5 py-3 rounded"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              alert("Application Submitted Successfully!");
              onClose();
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded"
          >
            Submit
          </button>

        </div>

      </div>

    </div>
  );
}

export default ApplyModal;