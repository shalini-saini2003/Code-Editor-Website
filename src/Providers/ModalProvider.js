import { createContext, useState} from "react";

export const ModalContext=createContext();

export const modalConstants={
   CREATE_PLAYGROUND:'CREATE_PLAYGROUND',
   CREATE_FOLDER:'CRAETE_FOLDER',
   UPDATE_FOLDER_TITLE:'UPDATE_FOLDER_TITLE',
   UPDATE_FILE_TITLE:'UPDATE_FILE_TITLE',
   CREATE_CARD: 'CREATE_CARD',
}

export const ModalProvider = ({children}) => {
    const [modalType,setModalType]=useState(null);
    const [modalPayLoad,setModalPayLoad]=useState(null);

    const closeModal=()=>{
        setModalType(null);
        setModalPayLoad(null);
    }
    console.log({modalType});
    const modalFeature={
        openModal:setModalType,
        closeModal,
        activeModal:modalType,
        modalPayLoad,
        setModalPayLoad,
    }
  return (
    <ModalContext.Provider value={modalFeature}>
        {children}
    </ModalContext.Provider>
  );
}


