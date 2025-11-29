import { useContext } from "react"
import { Modal } from "../../Providers/Modal"
import { RightContainer } from "./RightContainer"
import "./index.scss"
import { ModalContext, modalConstants } from "../../Providers/ModalProvider"
export const HomeScreen=()=>{
    const modalFeatures=useContext(ModalContext);

    const openCreatePlaygroundModal=()=>{
        modalFeatures.openModal(modalConstants.CREATE_PLAYGROUND)
    };
    return (
        <div className="home-container">
            <div className="left-container">
                <div className="items-container">
                <img src="logo.png"></img>
                <h1>Code Deck</h1>
                <h2>Code. Compile. Debug.</h2>
                <button onClick={openCreatePlaygroundModal}>
                <span class="material-symbols-outlined">add</span>
                    <span>Create playground</span>
                    </button>
                </div>
            </div>
            
            <RightContainer/>
            <Modal/>
        </div>
    )
}