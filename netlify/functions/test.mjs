const nodemailer = require("nodemailer");

exports.handler = async (event, context, callback) => {

    const transporter = nodemailer.createTransport({
        host: process.env.MAIL_HOST,
        port: 587,
        secure: false,
        auth: {
            user: process.env.MAIL_USERNAME,
            pass: process.env.MAIL_PASSWORD
        }
    });

    let info = await transporter.sendMail({
        from: `"My Name 👻" <${process.env.MAIL_USERNAME}>`,
        to: "bar@example.com, baz@example.com, temuujin64@gmail.com",
        subject: "Hello ✔",
        text: "Hello world?",
        html: "<b>Hello world?</b>",
    });

    if (info.messageId) {
        return {
            statusCode: 200,
            body: nodemailer.getTestMessageUrl(info)
        }
    }

    return {
        statusCode: 400,
        body: "Oops"
    }
};