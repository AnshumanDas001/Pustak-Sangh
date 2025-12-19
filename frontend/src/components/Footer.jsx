import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-200 py-10 px-4 mt-10">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-semibold text-lg">Pushtak Sangh</h3>
          <p className="text-sm text-gray-400 mt-2">Give books a second life. Share what youve finished and discover whats nearby.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/nearby" className="hover:text-white">Nearby</Link></li>
            <li><Link to="/donate" className="hover:text-white">Donate</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Connect</h4>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white" aria-label="Facebook"><FaFacebook /></a>
            <a href="#" className="hover:text-white" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" className="hover:text-white" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto mt-8 border-t border-white/10 pt-4 flex items-center justify-between text-xs text-gray-400">
        <span> {new Date().getFullYear()} Pushtak Sangh</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Terms</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
