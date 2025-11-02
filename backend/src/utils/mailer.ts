import nodemailer from "nodemailer";

export const sendOrderEmail = async (to: string, order: any) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false, // true for 465, false for 587
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const productList = order.products
    .map((p: any) => `<li>${p.name} - $${p.price}</li>`)
    .join("");

  const html = `
    <h2>Order Confirmation</h2>
    <p>Thank you, ${order.customer}!</p>
    <p>Your total amount: <b>$${order.totalAmount}</b></p>
    <p>Products:</p>
    <ul>${productList}</ul>
  `;

  await transporter.sendMail({
    from: `"Foodzy Orders" <${process.env.SMTP_USER}>`,
    to,
    subject: "Your Foodzy Order Confirmation",
    html,
  });

  console.log(`✅ Email sent to ${to}`);
};
