function getUserDetails(id){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve({userroll: "123"})
        },2000);
    })
};
const myfun = async() =>{
    console.log("Name : Tharun")
    const result = await getUserDetails("456");
    console.log(result);
    console.log("Department : CSE");
};
myfun();