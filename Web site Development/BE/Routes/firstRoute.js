const express = require('express');
const router = express.Router();


const FirstController = require('../Controllers/firstController');
// const MailController = require('../Controllers/mailsenderController');
// const upload = require('../middleware/multer'); 

// router.get("/get-data", FirstController.TestingAPI);
// router.post("/file-upload", upload.array('file', 3), FirstController.UploadFile);
// router.post("/send-mail", MailController.SendMail);
router.post("/encrypt",FirstController.Encryption);
router.post("/verify-encrypt",FirstController.VerifyEncryption);

module.exports = router;
