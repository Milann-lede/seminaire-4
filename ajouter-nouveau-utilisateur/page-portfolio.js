async function getgoogle(){
    let result = await fetch('http://localhost:3000/user/1',{
        method: "POST"
    });
    let content = await result.json();
    console.log(content);
}

getgoogle();

