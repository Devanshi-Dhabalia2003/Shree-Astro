import nodemailer from 'nodemailer';

export const sendUserStatusMail = async (userEmail, booking, status) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const isApproved = status === 'approved';

  await transporter.sendMail({
    from: `"Pooja Booking" <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: `Pooja Cancellation ${isApproved ? 'Approved' : 'Rejected'}`,
    html: `
    <div style="font-family:Arial; background:#f4f6f8; padding:30px;">
      <div style="max-width:600px; margin:auto; background:#fff; border-radius:8px;">
        <div style="
          background:${isApproved ? '#27ae60' : '#c0392b'};
          color:#fff;
          padding:20px;
          text-align:center;">
          <h2>Cancellation ${isApproved ? 'Approved' : 'Rejected'}</h2>
        </div>

        <div style="padding:25px;">
          <p>Dear Devotee,</p>

          <p>
            Your cancellation request for the following pooja has been
            <b>${isApproved ? 'approved' : 'rejected'}</b>.
          </p>

          <table style="width:100%; margin-top:15px;">
            <tr><td><b>Pooja</b></td><td>${booking.poojaName}</td></tr>
            <tr><td><b>Date</b></td><td>${booking.appointmentDate}</td></tr>
            <tr><td><b>Status</b></td>
              <td style="color:${isApproved ? 'green' : 'red'};">
                <b>${isApproved ? 'Approved' : 'Rejected'}</b>
              </td>
            </tr>
          </table>

          <p style="margin-top:20px;">
            Thank you for using our Pooja Booking service.
          </p>
        </div>

        <div style="background:#f1f1f1; padding:12px; text-align:center; font-size:12px;">
          © ${new Date().getFullYear()} Pooja Booking System
        </div>
      </div>
    </div>
    `,
  });
};
