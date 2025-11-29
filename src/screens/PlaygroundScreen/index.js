import { useParams } from "react-router-dom"
import "./index.scss"
import { EditorContainer } from "./EditorContainer";
import { useCallback, useState } from "react";
import { makeSubmition } from "./service";
export const PlaygroundScreen=()=>{
    const params=useParams();
    console.log(params);
    const {fileId,folderId}=params;
    const [input,setInput]=useState('');
    const [output,setOutput]=useState('');
    const [showloader,setShowLoader]=useState(false);

    const importInput=(e)=>{
        const file=e.target.files[0];
        //showing another file
        const extension = file.name.split(".").pop()?.toLowerCase();
        const allowedExtensions = ["c", "cpp", "js", "py", "java", "txt","javascript"]; // ✅ Add whatever you want
      
        const fileType = allowedExtensions.includes(extension);
       
        if(fileType){
            const fileReader=new FileReader();
            fileReader.readAsText(file);
            fileReader.onload=(e)=>{
                // console.log(e.target.result);
                setInput(e.target.result);
            }
            
        }
        else{
            alert("Please Choose Program File");
        }
    }
    const exportOutput=()=>{
        //download a text file that contain output
        const outputValue=output.trim();
        if(!outputValue){
            alert("Output is Empty");
            return;
        }
        const bolb=new Blob([outputValue,{type:"text/plain"}])
        const url=URL.createObjectURL(bolb);
        const link=document.createElement("a");
        link.href=url;
        link.download=`output.txt`;
        link.click();
    }

    
const callback=({apiStatus,data,message})=>{
    if(apiStatus==='loading'){
        setShowLoader(true);
    }
    else if(apiStatus==='error'){
        setOutput("Something Get Wrong");
    }
    else{
        if(data.status.id===3){
        setOutput(atob(data.stdout));
        }
        else{
            setOutput(atob(data.stderr));
        }
    }
}
    const runCode=useCallback(({code,language})=>{
        makeSubmition({code,language,input,callback})
    },[input])

    return (
        <div className="playground-container">
            <div className="header-container">
                <img className="logo" src="/logo.png"/>
            </div>
            <div className="content-container">
                <div className="editor-container">
                    <EditorContainer fileId={fileId}  folderId={folderId} runCode={runCode}/>
                </div>
                <div className="input-output-container">
                    <div className="input-header">
                        <b>Input:</b>
                        <label htmlFor="input" className="icon-container" >
                            <span className="material-symbols-outlined">cloud_download</span>
                            <b>Import Input</b>
                        </label>
                        <input type="file" id="input" style={{display:"none"}}  onChange={importInput}/>
                    </div>
                    <textarea value={input} onChange={(e)=>setInput(e.target.value)}></textarea>
                </div>
                <div className="input-output-container">
                    <div className="input-header">
                        <b>Output:</b>
                        <button className="icon-container" onClick={exportOutput}>
                            <span className="material-symbols-outlined">cloud_upload</span>
                            <b>Export Output</b>
                        </button>
                    </div>
                    <textarea readOnly value={output}   onChange={(e)=>setOutput(e.target.value)}></textarea>
                </div>
       
            </div>
            {showloader &&  <div className="fullpage-loader">
            <div className="loader"></div>
        </div>
           }
        </div>
    );
}