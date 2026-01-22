const React=require('react');
const Bcrypt=require('bcrypt');
const cron=require('node-cron');


const TestingAPI = (req, res) => {
    console.log("Responding...");
    return res.status(200).json({ message: "API working" });
};

const UploadFile = async (req, res) => {
    try {
        console.log(req.files);
        return res.status(200).json(req.files);
    } catch (err) {
        console.log(err);
        return res.status(500).json(err);
    }
};
//Password Encryption
const Encryption=async(req,res)=>{
    try{
        const encode=await Bcrypt.hash(req.body.password,10)
        return res.status(200).json(encode)
    }
    catch(err){
        console.log(err);
        return res.status(500).json(err)
    }
}
//Verify the password
const VerifyEncryption=async(req,res)=>{
    try{
        const encrypted="$2b$10$sO6FJOO6GdRyagtnSRlw1.RIRJnF1tNE90drsWSvgC39zr0urjPPC"
        const result=await Bcrypt.compare(req.body.password,encrypted)
        return res.status(200).json(result)
    }
    catch(err){
        console.log(err);
        return res.status(500).json(err);
    }
}
//Cron Automatic Task Scheduling
cron.schedule("* * * * * *",()=>{
    console.log('DIVAR');
    console.log('VARMA');
});


module.exports = {
    TestingAPI,
    UploadFile,
    Encryption,
    VerifyEncryption

};

