import nodemailer from "nodemailer";

export const sendCancelStatusMail = async (booking, userEmail, status) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const isApproved = status === "cancelled";

  const buttonText = isApproved ? "Booking Cancelled" : "Booking Active";
  const buttonColor = isApproved ? "#27ae60" : "#c0392b";

  await transporter.sendMail({
    from: `"Pooja Booking System" <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: isApproved
      ? "✅ Pooja Cancellation Approved"
      : "❌ Pooja Cancellation Rejected",
    html: `
      <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:30px;">
        <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px; overflow:hidden;">
          
          <div style="background:${buttonColor}; color:#ffffff; padding:20px; text-align:center;">
            <h2>
              ${isApproved ? "Cancellation Approved" : "Cancellation Rejected"}
            </h2>
          </div>

          <div style="padding:25px; color:#333;">
            <p>Dear Devotee,</p>

            <p>
              ${
                isApproved
                  ? "Your pooja booking cancellation request has been <b>approved</b> by Maharaj."
                  : "Your pooja booking cancellation request has been <b>rejected</b> by Maharaj."
              }
            </p>

            <table style="width:100%; margin:20px 0; font-size:14px;">
              <tr>
                <td><b>Pooja Name</b></td>
                <td>${booking.poojaName}</td>
              </tr>
              <tr>
                <td><b>Appointment Date</b></td>
                <td>${booking.appointmentDate}</td>
              </tr>
              <tr>
                <td><b>Status</b></td>
                <td style="color:${buttonColor}; font-weight:bold;">
                  ${isApproved ? "Cancelled" : "Confirmed"}
                </td>
              </tr>
            </table>

            <div style="text-align:center; margin:30px 0;">
              <span style="
                display:inline-block;
                padding:12px 26px;
                background:${buttonColor};
                color:#ffffff;
                border-radius:6px;
                font-size:14px;
                font-weight:bold;
                cursor:default;
              ">
                ${buttonText}
              </span>
            </div>

            <p>
              If you have any questions, please contact the temple administration.
            </p>

            <p>🙏 Thank you for your devotion and understanding.</p>
          </div>

          <div style="background:#f1f1f1; padding:12px; text-align:center; font-size:12px; color:#666;">
            Pooja Booking System • This is an automated message
          </div>
        </div>
      </div>
    `,
  });
};
