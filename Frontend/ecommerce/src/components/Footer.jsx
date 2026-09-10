
import './Footer.css'
import {Link} from 'react-router-dom';
import {FaGithub, FaLinkedin} from 'react-icons/fa';

function Footer(){
    return(
        
        <div className = "footer">

            <h2>RT Store</h2>

            <p>Your One-Stop Shop for Electronics</p>

            <div className = "footer-content">
                <p>Follow us</p>
                <a href = "https://github.com/Ravi-Teja-01">
                    <FaGithub/>
                    <span>Github</span>
                </a>
                <a href ="https://www.linkedin.com/in/raviteja-puram">
                <FaLinkedin/>
                    <span>LinkedIn</span>
                
                </a>
            
            </div>
            <div className = "all-rights">
                <p>
                    ©️RT Store, All Rights Reserved.
                </p>
            </div>

        </div>
        
    )
}

export default Footer;