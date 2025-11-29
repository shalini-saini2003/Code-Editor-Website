import './CreatePlaygroundModal.scss'
import {Styles} from "./CreateFolderModal"
import { ModalContext } from "../ModalProvider";
import { PlaygroundContext } from "../PlaygroundProvider";
import { useContext } from 'react';

export const UpdateFileTitleModal=()=>{

    const {closeModal,modalPayLoad}=useContext(ModalContext);
    const {editFileTitle}=useContext(PlaygroundContext);
 
 
    const onSubmitModal=(e)=>{
     e.preventDefault();
     const fileName=e.target.fileName.value;
     editFileTitle(fileName,modalPayLoad.folderId,modalPayLoad.fileId);
     closeModal();
    }

    return <div className="modal-container">
        <form className="modal-body" onSubmit={onSubmitModal}>
        <span onClick={closeModal} className="material-symbols-outlined  close" style={{cursor:"pointer"}}>close</span>
            <h1>Update Card Tile</h1>
            <div style={Styles.inputContainer}>
            <input name="fileName" required style={Styles.input} placeholder="Enter File Name"/>
           <button style={Styles.btn} type="submit">Edit File Title</button>
            </div>
        </form>
    </div>
    
}