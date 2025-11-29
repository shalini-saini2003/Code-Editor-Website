// import React, { useState } from "react";
import { useContext, useRef, useState } from "react";
import "./EditorContainer.scss"
import { Editor } from "@monaco-editor/react";
import { PlaygroundContext } from "../../Providers/PlaygroundProvider";
import { defaultCode } from "../../Providers/PlaygroundProvider";
import { makeSubmition } from "./service";
const editorOptions={
    fontSize:18,
    wordWrap:'on',
}
const fileExtensionMapping={
    cpp:'cpp',
    javascript:'js',
    python:'py',
    java:'java',
   
}
export const EditorContainer=({fileId,folderId,runCode})=>{
    const {getDefaultCode,getDefaultLanguage,updateLanguage,saveCode}=useContext(PlaygroundContext);
    const [code,setCode]=useState(()=>{
        return getDefaultCode(fileId,folderId);
    });
    const [language,setLanguage]=useState(()=>getDefaultLanguage(fileId,folderId));
    const [theme,setTheme]=useState("vs-dark");
    const codeRef=useRef(code);

   

    const [isFullScreen,setIsFullScreen]=useState(false);

    const onChangeCode=(newcode)=>{
        //TODO: handle something with the new code
        // console.log(newcode);
        codeRef.current=newcode; //not rerender 
    }
    const importCode=(event)=>{
        const file=event.target.files[0];
        const extension = file.name.split(".").pop()?.toLowerCase();
        const allowedExtensions = ["c", "cpp", "js", "py", "java", "txt","javascript"]; // ✅ Add whatever you want
      
        const isProgramFile = allowedExtensions.includes(extension);
       
        if(isProgramFile){
            const fileReader=new FileReader();
            fileReader.readAsText(file);
            fileReader.onload=function(value){
                console.log(value.target.result);

                const importedCode=value.target.result;
                setCode(importedCode);
                codeRef.current=(importedCode);
            }
        }
        else{
            alert("Please Choose Program File");
        }
    }

    const exportCode=()=>{
        //extract code
        console.log(codeRef.current);
        const codeValue=codeRef.current?.trim();

        if(!codeValue){
            alert("Please type come code in editor");
        }
        //create a blob /instatnt file in memory

        const codeBlob=new Blob([codeValue],{type: "text/plain"});
        //create a downlodable link with blob data
        const downloadUrl=URL.createObjectURL(codeBlob);

        //create a clickable link to download the blob or file
        const link= document.createElement("a");
        link.href=downloadUrl;
      
        link.download=`code.${fileExtensionMapping[language]}`
        link.click();

    }

     const onChangeLanguage=(e)=>{
        const selectedLang = e.target.value;
        updateLanguage(fileId,folderId,selectedLang);
        setLanguage(selectedLang);
        setCode(defaultCode[selectedLang]);  // reset code to default template
        codeRef.current = defaultCode[selectedLang]; 
     }

     const onChangeTheme=(e)=>{
        setTheme(e.target.value);
     }

     const onsaveCode=()=>{
        saveCode(fileId,folderId,codeRef.current);
        alert("Code Save Successfully")
     }

     const fullScreen=()=>{
        if(isFullScreen)
        setIsFullScreen(!isFullScreen);
     }


     const onrunCode=()=>{
        runCode({code:codeRef.current,language})
     }

     

    return(
        <div className="root-editor-container" style={isFullScreen ? styles.fullScreen: {}}>
            <div className="editor-header">
                <div className="editor-left-container">
                    <b className="title">{"title of card"}</b>
                    <span className="material-symbols-outlined">edit</span>
                    <button onClick={onsaveCode}>Save Code</button>
                </div>
                <div className="editor-right-container">
                    <select onChange={onChangeLanguage} value={language}>
                        <option value="cpp">cpp</option>
                        <option value="javascript">javascript</option>
                        <option value="java">java</option>
                        <option value="python">python</option>
                    </select>
                    <select onChange={onChangeTheme} value={theme}>
                        <option value="vs-dark">vs-dark</option>
                        <option value="vs-light">vs-light</option>
                    </select>
                </div>
            </div>



        {/* --------Editor Bode--------- */}

        
            <div className="editor-body">
                <Editor
                   height={"100%"}
                   language={language}
                   options={editorOptions}
                   theme={theme}
                onChange={onChangeCode}
                value={code}

                />
            </div>







        {/* --------Editor Bode--------- */}
            <div className="editor-footer">
                <button className="btn" onClick={fullScreen}>
                    <span className="material-symbols-outlined">fullscreen</span>
                    <span>{isFullScreen?"Minimize":"Full Screen"}</span>
                </button>
                <label htmlFor="import-code" className="btn">
                    <span className="material-symbols-outlined">cloud_download</span>
                    <span>Import Code</span>
                </label>
                <input type="file"  accept=".c,.cpp,.txt,.js,.py,.html,.javascript" id="import-code" style={{display:'none'}} onChange={importCode}/>
                <button className="btn" onClick={exportCode}>
                <span className="material-symbols-outlined">cloud_upload</span>
                    <span>Export Code</span>
                </button>
                <button className="btn" onClick={onrunCode}>
                <span className="material-symbols-outlined">play_arrow</span>
                    <span>Run Code</span>
                </button>
            </div>




           
        </div>
    );
}

const styles={
    fullScreen: {
        position:'absolute',
        top:0,
        bottom:0,
        left:0,
        right:0,
        zIndex:10
    }
}