function admin(id,rollCallback){
    console.log("Id is : ",id);
    rollCallback({rollno : "12345678"});
}
function RollNo(roll,nameCallback){
    console.log("Roll NO is : ",roll.rollno);
    nameCallback({ username : "THARUN"});
}
function Name(nameObj){
    console.log("Name is : ",nameObj.username);
}
admin("1234",function(roll){
    RollNo(roll,function(nameObj){
        Name(nameObj);
    })
})