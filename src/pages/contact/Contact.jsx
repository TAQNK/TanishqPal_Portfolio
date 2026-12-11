import { CheckCircle, CircleX, Send } from "lucide-react";
import "./Contact.css";
import PaperBox from "../../components/paperBox/PaperBox";
import emailjs from "@emailjs/browser";
import { useState } from "react";

import ThreeDots from "./../../assests/three-dots.gif";
const emailJS = {
  publicKey: "NTPXYhstRdVZoiNGb",
  emailServiceId: "service_frfirt4",
  autoReplyTempId: "template_fuby7fx",
  sendNotiTempId: "template_9z4v804",
};

const Contact = ({userEmail}) => {
  // satus
  const [status, setStatus] = useState("idle");

  // form data
  const [formData, setFormData] = useState({
    username: "",
    user_email: "",
    message: "",
  });
  // updating the formdata object props
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  // sending the message to me
  const sendMessageHandler = async (event) => {
    event.preventDefault();
    setStatus("loading");

    // console.log(formData);
    
    try {
      // send noti
      await emailjs.send(
        emailJS.emailServiceId,
        emailJS.sendNotiTempId,
        formData,
        {
          publicKey: emailJS.publicKey,
        },
      );  

      // send ack to visitor
      await emailjs.send(
        emailJS.emailServiceId,
        emailJS.autoReplyTempId,
        formData,
        {
          publicKey: emailJS.publicKey,
        },
      );

      // alert("Message sent successfully!");
      setStatus("success");

      // Clear the form
      setFormData({
        username: "",
        user_email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS connection error!!!");
      setStatus("error");
      // alert("Connection timed out!!!");
    }
  };
  // processing message states
  const renderStatusMessage = () => {
    if (status === "idle") {
      return (
        <form className="message-box" onSubmit={sendMessageHandler}>
          <p>
            Got a project, a hard problem, or just want to say hi? Send it over.
            I read every message
          </p>
          <textarea
            placeholder="tell your project idea or story here ..."
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <div className="message-details">
            <input
              type="text"
              placeholder="Name"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            ></input>
            <input
              type="email"
              placeholder="Email"
              name="user_email"
              value={formData.user_email}
              onChange={handleChange}
              required
            ></input>
            <button type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Sending..." : "Send"}
            </button>
          </div>
        </form>
      );
    } else if (status === "loading") {
      return (
        <div className="message-box">
          <div className="animation-container">
            <img
              src={ThreeDots}
              alt="Sending message animation"
              className="email-gif"
            />
          </div>
        </div>
      );
    } else if (status === "success") {
      return (
        <div className="message-box">
          <div className="animation-container">
            <CheckCircle size={30} stroke="green" />
            <p>Message Sent </p>
          </div>
        </div>
      );
    } else if (status === "error") {
      return (
        <div className="message-box">
          <button className="animation-container retry-btn" onClick={()=>{
            setStatus("idle")
          }}>
            <CircleX className="lucid-cross" />
            <p>Please try again.</p>
          </button>
        </div>
      );
    } else {
      return null;
    }
  };

  return (
    <section className="contact-section">
      <p>say hi</p>
      <PaperBox title={"CONTACT"} />
      {renderStatusMessage()}
      <div className="contact-foot">
        <Send size={25} />
        <p>Open to new work and problems</p>
      </div>
      <p className="contact-email">{userEmail}</p>
    </section>
  );
};

export default Contact;
