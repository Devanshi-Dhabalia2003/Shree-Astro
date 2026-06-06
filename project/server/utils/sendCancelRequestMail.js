import nodemailer from "nodemailer";

export const sendCancelRequestMail = async (booking) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const approveLink = `${process.env.FRONTEND_URL}/api/appointments/approve-cancel/${booking._id}`;
  const rejectLink = `${process.env.FRONTEND_URL}/api/appointments/reject-cancel/${booking._id}`;

  await transporter.sendMail({
    from: `"Pooja Booking System" <${process.env.EMAIL_USER}>`,
    to: process.env.MAHARAJ_EMAIL,
    subject: "🛑 Cancellation Approval Required",
    html: `
      <div style="font-family:Arial; padding:20px">
        <h2>Cancellation Request</h2>

        <p><b>Pooja:</b> ${booking.poojaName}</p>
        <p><b>Date:</b> ${booking.appointmentDate}</p>

        <p>Please take action:</p>

        <a href="${approveLink}" style="
          padding:12px 20px;
          background:#27ae60;
          color:#fff;
          text-decoration:none;
          border-radius:5px;
          margin-right:10px;
        ">Approve</a>

        <a href="${rejectLink}" style="
          padding:12px 20px;
          background:#c0392b;
          color:#fff;
          text-decoration:none;
          border-radius:5px;
        ">Reject</a>
      </div>
    `,
  });
};
