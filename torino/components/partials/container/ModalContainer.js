import React from "react";

function ModalContainer({ children, isOpen, setIsOpen }) {
  if (!isOpen) return;

  return (
    <div className="fixed top-0 right-0 z-10 bg-black/20 backdrop-blur-[2px] w-lvw h-lvh">
      <div className="w-full h-full flex items-center justify-center">
        <div className="min-w-10 min-h-10">{children}</div>
      </div>
    </div>
  );
}

export default ModalContainer;
