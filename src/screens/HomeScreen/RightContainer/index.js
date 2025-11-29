import { useContext } from "react"
import {PlaygroundContext} from "../../../Providers/PlaygroundProvider"
import "./index.scss"
import {ModalContext, modalConstants} from "../../../Providers/ModalProvider"
import { useNavigate } from "react-router-dom"

const Folder=({folderTitle,cards,folderId})=>{
    
    const {deleteFolder,deleteFile}=useContext(PlaygroundContext);
    const {openModal,setModalPayLoad}=useContext(ModalContext);
    const navigate=useNavigate();

    const onDeleteFolder=()=>{
        deleteFolder(folderId);
    }

    const oneditFolderTitle=()=>{
        setModalPayLoad(folderId);
        openModal(modalConstants.UPDATE_FOLDER_TITLE);
    }

    const openCreateCardModal=()=>{
        setModalPayLoad(folderId);
        openModal(modalConstants.CREATE_CARD);
    }

    return <div className="folder-container">
    <div className="folder-header">
        <div className="folder-header-item">
        <span class="material-symbols-outlined" style={{color:"#FFCA29"}}>
            folder
            </span>
            <span>{folderTitle}</span>
        </div>
        <div className="folder-header-item">
            <span className="material-symbols-outlined" onClick={onDeleteFolder} >delete</span>
            <span className="material-symbols-outlined" onClick={oneditFolderTitle}>edit</span>
            <button onClick={openCreateCardModal}>
                <span className="material-symbols-outlined">add</span>
                <span>New Playground</span>
            </button>
        </div>
    </div>
    <div className="card-container">
       {
        cards?.map((file,index)=>{

            const onEditFile=()=>{
                setModalPayLoad({fileId:file.id,folderId:folderId});
                openModal(modalConstants.UPDATE_FILE_TITLE);
            }

            const onDeleteFile=()=>{
                deleteFile(folderId,file.id);
            }

            const naviagteToPlaygroundScreen=()=>{
                //TODO : navigate to next screen by proving file id and folderid
                console.log({fileId:file.id, folderId:folderId});
                navigate(`/playground/${file.id}/${folderId}`);

            }

            return (
                <div className="card" key={index} onClick={naviagteToPlaygroundScreen}>
            
                <img src="logo.png"/>
                <div className="title-container">
                    <span>{file?.title}</span>
                    <span>Language: {file?.language}</span>
    
                
                </div>
                <div className="card-item" style={{display:'flex',gap:'10px'}}>
                    <span className="material-symbols-outlined" onClick={onDeleteFile}>delete</span>
                    <span className="material-symbols-outlined" onClick={onEditFile}>edit</span>
                </div>
            </div>
            )
        })
       }
    </div>
</div>
}
export const RightContainer=()=>{

    const {folders}=useContext(PlaygroundContext);
    const modalFeatures=useContext(ModalContext);

    const openCreateNewFolderModule=()=>{
        modalFeatures.openModal(modalConstants.CREATE_FOLDER);
    }


    return <div className="right-container">
        <div className="header">
            <div className="title"><span>My</span> Playground</div>
            <button className="add-folder" onClick={openCreateNewFolderModule}>
                <span  className="material-symbols-outlined">add</span>
                <span>New Folder</span>
            </button>
        </div>
        {
            folders?.map((folder,index)=>{
                return <Folder folderTitle={folder?.title}  cards={folder?.files} key={index} folderId={folder?.id}/>
            })
        }
        
    </div>
}
