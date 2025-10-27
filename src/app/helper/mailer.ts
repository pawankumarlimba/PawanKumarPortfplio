import nodemailer from 'nodemailer';

export const sendemail = async ({email ,message}:any)=>{
  try {
    
      
    var transport = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
    secure: true,
        auth: {
          user: process.env.USER,
          pass: process.env.PASS,
        }
      });


      const mailOptions = {
        from:process.env.USER,
        to: process.env.FROM,
        subject: 'New message from your portfolio website',
        text: `Email: ${email}\n\nMessage: ${message}`,
        html : `${message} ${email}`,
      }
      const mailresponse=await transport.sendMail(mailOptions);
      return mailresponse;
    
   
    
  } catch (error:any) {
    throw new Error(error.message)
  }
}
