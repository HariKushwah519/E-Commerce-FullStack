import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <>
      <h2 id="us">Contact Us.</h2>
      <form action="" id="cont">
        <p id="par">
          it's Quick and very easy , hopefully you find which you want..
        </p>
        <input type="text" id="contact1" placeholder="first name" />
        &nbsp; &nbsp;
        <input type="text" id="contact2" placeholder="Surname" />
        <br />
        <br />
        <label htmlFor="eml" id="coneml">
          Enter the email:
        </label>
        <br />
        <input type="email" id="eml2" />
        <br />
        <br />
        <label htmlFor="phone" id="pno">
          Phone No:
        </label>
        <br />
        <input type="number" id="phone" />
        <br />
        <br />
        <button id="btn">Send Message</button>
      </form>
    </>
  );
}

export default Contact;
