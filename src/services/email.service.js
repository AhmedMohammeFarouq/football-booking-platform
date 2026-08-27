import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "ahmedmohammedfarouq@gmail.com",
        pass: "jnxkjjwvjvffagav"
    }
});

export const sendEmail = async ({
    to,
    subject,
    text
}) => {
    await transporter.sendMail({
        from: `"Football Booking Platform" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        text
    });
};