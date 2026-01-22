const nodemailer = require('nodemailer');
const path = require('path');

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS
    }
});

const SendMail = async (req, res) => {
    try {
        const result = await transporter.sendMail({
            from: process.env.EMAIL,
            to: process.env.EMAIL,
            subject: "Testing Subject",
            text: "This is a test mail",
            attachments: [
                {
                    filename: "apple.jpg",
                    path: path.join(__dirname, "C:/Varshi/FSD WITH REACT NATIVE/Web site Development/BE/uploads/apple.jpg")
                }
            ]
        });

        return res.status(200).json(result);
    } catch (err) {
        return res.status(500).json(err);
    }
};

module.exports = { SendMail };
