import { useContext, createContext, useState, useEffect } from "react";
import {v4} from 'uuid'
export const PlaygroundContext=createContext();

const initialData=[
{
   
    id: v4(),
    title: 'DSA',
    files: [
        {
            id: v4(),
            title:'index',
            code: 'cout<<"Hello World";',
            language: 'cpp',
        }
    ]

},
{
   
    id: v4(),
    title: 'Frontent',
    files: [
        {
            id: v4(),
            title:'test',
            code: 'console.log("Hello World");',
            language: 'javascript',
        }
    ]

}
];

export const defaultCode={
    ['cpp']:`
#include<iostream>
using namespace std;

int main()
{
    cout<<"Hello World";
    return 0;
}
    `,
    ['javascript']:`console.log("Hello World");`,
    ['python']:`print("Hello World")`,
    ['java']:`
public class Main
{
    public static void main(String args[])
    {
        System.out.println("Hello World");
    }
}
    `,
}

export const PlaygroundProvider=({children})=>{
    const [folders,setFolders]=useState(()=>{
        const localData=localStorage.getItem('data');
        if(localData){
            return JSON.parse(localData);
        }
        return initialData;
    });

    const createNewPlayground=(newplayground)=>{
        console.log({newplayground},"inside the playground");
        const {folderName,filename,language}=newplayground;
        const newFolder=[...folders];
        newFolder.push({
            id:v4(),
            title : folderName,
            files:[
                {
                    id:v4(),
                    title: filename,
                    code: defaultCode[language],
                    language
                }
            ]
        })

        localStorage.setItem('data',JSON.stringify(newFolder));
        setFolders(newFolder);
    }

    const createNewFolder=(folderName)=>{
        const newFolder={
            id: v4(),
            title:folderName,
            files:[]
        }

        const allFolders=[...folders,newFolder];
        localStorage.setItem('data',JSON.stringify(allFolders));
        setFolders(allFolders);
    }

    const deleteFolder=(id)=>{
        //to delte folder with id
        //updte local storage

       const updateFolderlist= folders.filter((folderItem)=>{
            return folderItem.id!==id;
        })

        localStorage.setItem('data',JSON.stringify(updateFolderlist));
        setFolders(updateFolderlist);
    }

    const editFolderTitle=(newFolderName,id)=>{
        const updateFolderList= folders.map((folderItem)=>{
            if(folderItem.id===id){
                folderItem.title=newFolderName
            }
            return folderItem;
        })

        localStorage.setItem('data',JSON.stringify(updateFolderList));
        setFolders(updateFolderList);
    }

    const editFileTitle=(newFileName,folderId,fileId)=>{
        const copyFolders=[...folders];
            for(let i=0;i<copyFolders.length;i++){
                if(folderId===copyFolders[i].id){
                    console.log(copyFolders[i].id);
                    const files=copyFolders[i].files;
                    for(let j=0;j<files.length;j++){
                        if(files[j].id===fileId){
                            console.log(files[j].id);
                        files[j].title=newFileName;
                        break;
                        }
                    }
                    break;
                }
                
            }


            localStorage.setItem('data',JSON.stringify(copyFolders));
            setFolders(copyFolders);
        }
    
    const deleteFile=(folderId,fileId)=>{
        const copyFolders=[...folders]
        for(let i=0;i<copyFolders.length;i++){
            if(copyFolders[i].id===folderId){
                const files=[...copyFolders[i].files];
                copyFolders[i].files=files.filter((file)=>{
                    return file.id!==fileId;
                })
                break;
            }
        }

        localStorage.setItem('data',JSON.stringify(copyFolders));
        setFolders(copyFolders);
    }


    const createPlayground=(folderId,file)=>{
        const copyFolders=[...folders];
        for(let i=0;i<copyFolders.length;i++){
            if(copyFolders[i].id===folderId){
                copyFolders[i].files.push(file);
                break;
            }
        }
        localStorage.setItem('data',JSON.stringify(copyFolders));
        setFolders(copyFolders);
    }

    const getDefaultCode=(fileId,folderId)=>{
        for(let i=0;i<folders.length;i++){
            if(folders[i].id===folderId){
                for(let j=0;j<folders[i].files.length;j++){
                    const currentFile=folders[i].files[j];
                    if(fileId===currentFile.id){
                        return currentFile.code;
                    }
                }
            }
        }
    }

    const getDefaultLanguage=(fileId,folderId)=>{
        for(let i=0;i<folders.length;i++){
            if(folders[i].id===folderId){
                for(let j=0;j<folders[i].files.length;j++){
                    const currentFile=folders[i].files[j];
                    if(fileId===currentFile.id){
                        return currentFile.language;
                    }
                }
            }
        }
    }

    const updateLanguage=(fileId,folderId,language)=>{
        const newfolder=[...folders];
        for(let i=0;i<newfolder.length;i++){
            if(newfolder[i].id===folderId){
                for(let j=0;j<newfolder[i].files.length;j++){
                    const currentFile=newfolder[i].files[j];
                    if(fileId===currentFile.id){
                        newfolder[i].files[j].code=defaultCode[language];
                        newfolder[i].files[j].language=language;
                    }
                }
            }
        }
        localStorage.setItem('data',JSON.stringify(newfolder));
        setFolders(newfolder);
    }
    const saveCode=(fileId,folderId,newCode)=>{
        const newfolder=[...folders];
        for(let i=0;i<newfolder.length;i++){
            if(newfolder[i].id===folderId){
                for(let j=0;j<newfolder[i].files.length;j++){
                    const currentFile=newfolder[i].files[j];
                    if(fileId===currentFile.id){
                        newfolder[i].files[j].code=newCode;
                    }
                }
            }
        }
        localStorage.setItem('data',JSON.stringify(newfolder));
        setFolders(newfolder);
    }

    useEffect(()=>{
        if(!localStorage.getItem('data')){
            localStorage.setItem('data',JSON.stringify(folders));
        }
    },[])
 
    const playgroundFeatures={
        folders,
        createNewPlayground,
        createNewFolder,
        deleteFolder,
        editFolderTitle,
        editFileTitle,
        deleteFile,
        createPlayground,
        getDefaultCode,
        getDefaultLanguage,
        updateLanguage,
        saveCode,
    }
   
    return (
        <PlaygroundContext.Provider value={playgroundFeatures}>
            {children}
        </PlaygroundContext.Provider>
    );
}