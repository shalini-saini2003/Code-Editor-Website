import { useContext } from "react"
import "./CreatePlaygroundModal.scss"
import { ModalContext} from "../ModalProvider"
import {v4} from "uuid"
import { PlaygroundContext, defaultCode } from "../PlaygroundProvider"


export const CreateCardModal=()=>{
    const {closeModal,modalPayLoad} =useContext(ModalContext);
    const {createPlayground}=useContext(PlaygroundContext);

    const onSubmitModal=(e)=>{
        e.preventDefault();
        const fileName=e.target.fileName.value;
        const language=e.target.language.value;

        const file={
            id: v4(),
            title: fileName,
            language,
            code: defaultCode[language],
        };

        createPlayground(modalPayLoad,file);
        closeModal();
    }

    return <div className="modal-container">
        <form className="modal-body" onSubmit={onSubmitModal}>
        <span onClick={closeModal}  className="material-symbols-outlined  close" style={{cursor:"pointer"}}>close</span>
            <h1>Create New Playground</h1>
            <div className="item">
                <input name="fileName" placeholder="Enter Card Title"/>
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