const languageCodeMap={
    cpp:54,
    python:92,
    javascript:93,
    java:91,
}

async function getSubmission(tokenId,callback){
    const url = `https://judge0-ce.p.rapidapi.com/submissions/${tokenId}?base64_encoded=true&fields=*`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '4986cd4232mshaf02be2ba181e9fp1aef12jsn12767389becb',
		'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const text = await response.text();
    const result = JSON.parse(text);
	return result;
} catch (error) {
	callback({apiStatus: 'error', message: JSON.stringify(error)});
}
}


export async function makeSubmition({code,language,callback,stdin}){
    //make submission
    const url = 'https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=true&wait=false&fields=*';
const httpOptions = {
	method: 'POST',
	headers: {
		'x-rapidapi-key': '4986cd4232mshaf02be2ba181e9fp1aef12jsn12767389becb',
		'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
		'Content-Type': 'application/json'
	},

body:JSON.stringify({
    language_id:languageCodeMap[language] ,
    source_code: btoa(code),
    stdin: btoa(stdin)
})
}
     
    try{
        callback({apiStatus:'loading'})
        const response=await fetch(url,httpOptions);
        const result=await response.json();
        const tokenId=result.token;
        let apiSubmmisionResult=null;
        let statusCode=1;
        while(statusCode===1 || statusCode===2){
            try{
               apiSubmmisionResult=await getSubmission(tokenId,callback);
                statusCode=apiSubmmisionResult.status.id;
            }
            catch(err){
                callback({apiStatus: 'error', message: JSON.stringify(err)});
                return;
            }
        }

        if(apiSubmmisionResult){
            callback({apiStatus: 'success', data:apiSubmmisionResult});
        }
    }
    catch(err){

        callback({
            apiStatus:'error',
            message: JSON.stringify(err)
        })
    }
}