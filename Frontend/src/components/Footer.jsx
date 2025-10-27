import React from 'react'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <span>© 2025 Pixie Pantry 🧁</span>
        <span className="footer-tagline">Crafted with love and wooden spoons 💖✨🥄</span>
        <span>Alejandra Menéndez Maojo I.E.S Monte Naranco 2024/2025</span>
      </div>
      <div className="footer-right">
        <a href="#" className="social-icon ">  <img
          src="/social/instagram.png"
        /></a>
        <a href="#" className="social-icon "><img
          src="/social/twitter.png"
        /></a>
        <a href="#" className="social-icon "><img 
          src="/social/youtube.png"
        /></a>
      </div>
    </footer>
  )
}
