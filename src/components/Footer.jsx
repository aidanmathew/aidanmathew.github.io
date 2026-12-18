import React from 'react'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import '../styles/Footer.css'

function Footer() {
  return (
    <div className="footer">
      <p>
        My work includes data engineering, software, embedded systems, and
        design projects.
      </p>
      <div className="socialMedia">
        <a
          href="https://www.linkedin.com/in/Aidan-Mathew/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://github.com/aidanmathew"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.instagram.com/aidan.math3w/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>

        <a href="mailto:aidanmathew20@gmail.com" aria-label="Email">
          <MdEmail />
        </a>
      </div>
      <p> &copy; {new Date().getFullYear()} Aidan Mathew.</p>
    </div>
  )
}

export default Footer
