import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
    return(
        <div className="footer">
            <div className="top"> 
            <div>
                <img src="../assets/Apni Dukan.jpeg" alt="" />
                <h1>Apni Dukaan</h1>
                <p>Deliver Everything Everywhere</p>
            </div>
            <div>
                <Link href="/">
                    <i className="fa-brands fa-facebook-square"></i>
                </Link>
                <Link href="/">
                    <i className="fa-brands fa-instagram-square"></i>
                </Link>
                <Link href="/">
                    <i className="fa-brands fa-behance-square"></i>
                </Link>
                <Link href="/">
                    <i className="fa-brands fa-twitter-square"></i>
                </Link>
            </div>
            </div>
            <div className="bottom"> 
            <div>
                <h4>Project</h4>
                <Link to="/">Changelog</Link>
                <Link to="/">Status</Link>
                <Link to="/">License</Link>
                <Link to="/">All Versions</Link>
            </div>

            <div>
                <h4>Community</h4>
                <Link to="/">Github</Link>
                <Link to="/">Issues</Link>
                <Link to="/">Project</Link>
                <Link to="/">Twitter</Link>
            </div>

            <div>
                <h4>help</h4>
                <Link to="/">Support</Link>
                <Link to="/">Troubleshooting</Link>
                <Link to="/">Contact us</Link>
                
            </div>

            <div>
                <h4>Others</h4>
                <Link to="/">Terms of Service</Link>
                <Link to="/">Privacy Policy</Link>
                <Link to="/">License</Link>
                
            </div>
            </div>
        </div>
    )
}

export default Footer;
