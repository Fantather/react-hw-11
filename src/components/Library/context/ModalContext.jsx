import { createContext, useContext, useState } from "react";
import ModalWrap from "../components/ModalWrap";


export const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const defaultValue = null;
  const [modalContent, setModalContent] = useState(defaultValue);

  function openModal(content) {
    setModalContent(content);
  }

  function closeModal() {
    setModalContent(defaultValue);
  }

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      {modalContent && <ModalWrap>{modalContent}</ModalWrap>}
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);