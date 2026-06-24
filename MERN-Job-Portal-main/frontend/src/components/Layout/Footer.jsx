import React, { useContext } from "react";
import { Context } from "../../main";
import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";

const Footer = () => {
  const { isAuthorized } = useContext(Context);

  return (
    <footer className={isAuthorized ? "footerShow" : "footerHide"}>
      {/* <div>&copy; All Rights Reserved By Kumari Shikha.</div> */}
      {/* <div>
        <Link to={"https://www.linkedin.com/in/shikha-aa923721a/"} target="_blank">
          <FaLinkedin />
        </Link>
        <Link to={"https://www.instagram.com/_shikha.01/"} target="_blank">
          <RiInstagramFill />
        </Link>
        <Link to={"https://github.com/shikha01"} target="_blank">
          <FaGithub />
        </Link>
      </div> */}
      <div>
        <h5 class='text-white text-lg font-semibold mb-4'>Contact Us</h5>
        <p class='text-sm mb-2'>📧 support@TalentBridge.com</p>
        <p class='text-sm mb-4'>📞 +91 9825647298</p>
      </div>
    </footer>
  );
};

export default Footer;
