import React from "react";

const Loading = () => {
  return (
    <div className="flex items-center justify-center w-full h-full bg-gray-900">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-200">Loading...</p>
      </div>
    </div>
  );
};

export default Loading;
