import { useContext } from "react"
import "./CreatePlaygroundModal.scss"
import { ModalContext } from "../ModalProvider";
import { PlaygroundContext } from "../PlaygroundProvider";
export const CreatePlayegroundModal=()=>{

    const modalFeatures=useContext(ModalContext);
    const playgroundFeatures=useContext(PlaygroundContext);
    const closeModal=()=>{
        modalFeatures.closeModal();
    };

    const onSubmitModal=(e)=>{
        e.preventDefault();
        console.log(e.target?.folderName?.value);
        const folderName= e.target.folderName.value;
        const filename= e.target.filename.value;
        const language= e.target.language.value;
        playgroundFeatures.createNewPlayground({
            folderName,
            filename,
            language
        });

        closeModal();
    };

    return <div className="modal-container">
        <form className="modal-body" onSubmit={onSubmitModal}>
            <span onClick={closeModal} className="material-symbols-outlined  close" style={{cursor:"pointer"}}>close</span>
            <h1>Create New Playground</h1>
            <div className="item">
                <p>Enter Folder Name</p>
                <input name="folderName" required/>
            </div>
            <div className="item">
                <p>Enter Card Name</p>
                <input name="filename"/>
            </div>
            <div className="item">
                <select name="language" required>
                    <option value="cpp">CPP</option>
                    <option value="java">Java</option>
                    <option value="python">Python</option>
                    <option value="javascript">javascript</option>
                </select>
                <button type="submit">Create Playground</button>
            </div>
        </form>
    </div>
} 