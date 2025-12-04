function getUserDetails(id,getUserSubject){
    console.log("getting user details by  userid",id);
    getUserSubject({userroll:"678"})

};
function getUserSubject(userRoll,getUserMarks){
    console.log("getting user subjects by rollno",userRoll);
    getUserMarks({subid:"en-1"})
}
function getUserMarks(userSubId){
    console.log("getting user marks by subid",userSubId);
}
getUserDetails("123",function(userRoll){
    getUserSubject(userRoll,function(userSubId){
        getUserMarks(userSubId)
    })
})