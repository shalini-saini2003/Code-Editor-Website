import "./CreatePlaygroundModal.scss"
import { useContext } from "react";
import {Styles} from "./CreateFolderModal"
import { ModalContext } from "../ModalProvider";
import { PlaygroundContext } from "../PlaygroundProvider";

export const UpdateFolderTitleModal=()=>{

    const {closeModal,modalPayLoad}=useContext(ModalContext);
   const {editFolderTitle}=useContext(PlaygroundContext);


   const onSubmitModal=(e)=>{
    e.preventDefault();
    const folderName=e.target.folderName.value;
    editFolderTitle(folderName,modalPayLoad);
    closeModal();
   }

    return <div className="modal-container">
        <form className="modal-body" onSubmit={onSubmitModal}>
        <span onClick={closeModal} className="material-symbols-outlined  close" style={{cursor:"pointer"}}>close</span>
            <h1>Update Folder Tile</h1>
            <div style={Styles.inputContainer}>
            <input name="folderName" required style={Styles.input} placeholder="Enter Folder Name"/>
           <button style={Styles.btn} type="submit">Edit Folder Title</button>
            </div>
        </form>
    </div>
}