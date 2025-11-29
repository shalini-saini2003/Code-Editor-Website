import { useContext, useState } from "react"
import { ModalContext, modalConstants } from "./ModalProvider"
import { CreatePlayegroundModal } from "./Modals/CreatePlaygroundModal";
import { CreateFolderModal } from "./Modals/CreateFolderModal";
import { UpdateFolderTitleModal } from "./Modals/UpdateFolderTitleModal";
import { UpdateFileTitleModal } from "./Modals/UpdateFileTitleModal";
import { CreateCardModal } from "./Modals/CreateCardModal";

export const Modal=()=>{
    const modalFeatures=useContext(ModalContext);
    console.log(modalFeatures.activeModal)
    return <>
        {modalFeatures.activeModal===modalConstants.CREATE_PLAYGROUND  && <CreatePlayegroundModal/>}
        {modalFeatures.activeModal===modalConstants.CREATE_FOLDER  && <CreateFolderModal/> }
        {modalFeatures.activeModal===modalConstants.UPDATE_FOLDER_TITLE  && <UpdateFolderTitleModal/> }
        {modalFeatures.activeModal===modalConstants.UPDATE_FILE_TITLE  && <UpdateFileTitleModal/>}
        {modalFeatures.activeModal===modalConstants.CREATE_CARD &&  <CreateCardModal/>}
    </>
}