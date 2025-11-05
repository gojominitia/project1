// src/contexts/ModalContext.jsx
import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState({});
  const navigate = useNavigate();

  const openModal = (modalName, data = {}) => {
    console.log(`Opening modal: ${modalName}`, data);
    setActiveModal(modalName);
    setModalData(data);
  };

  const closeModal = () => {
    console.log('Closing modal');
    setActiveModal(null);
    setModalData({});
  };

  const closeAllModals = () => {
    setActiveModal(null);
    setModalData({});
  };

  const isModalOpen = (modalName) => {
    return activeModal === modalName;
  };

  // Helper function to navigate between auth pages
  const navigateToAuth = (path) => {
    if (window.location.pathname.startsWith('/auth')) {
      navigate(path);
    } else {
      // If we're not on auth page, open as modal
      const modalName = path.replace('/auth/', '');
      openModal(modalName);
    }
  };

  const value = {
    activeModal,
    modalData,
    isModalOpen,
    openModal,
    closeModal,
    closeAllModals,
    navigateToAuth
  };

  return (
    <ModalContext.Provider value={value}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

export default ModalContext;