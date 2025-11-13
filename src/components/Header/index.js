// Write your code here
import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Popup from 'reactjs-popup'
import {GiHamburgerMenu} from 'react-icons/gi'
import {IoMdClose} from 'react-icons/io'
import {BsInfoCircleFill} from 'react-icons/bs'
import {AiFillHome} from 'react-icons/ai'
import './index.css'

class Header extends Component {
  state = {isPopupOpen: false}

  handleOpen = () => {
    this.setState({isPopupOpen: true})
  }

  handleClose = () => {
    this.setState({isPopupOpen: false})
  }

  onClickWebsite = () => {
    const {history} = this.props
    history.replace('/')
  }

  render() {
    const {isPopupOpen} = this.state

    return (
      <>
        <nav className="header-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/hamburger-menu-website-logo.png"
            alt="website logo"
            className="website-logo"
            onClick={this.onClickWebsite}
          />
          <>
            <Popup
              modal
              trigger={
                <button
                  data-testid="hamburgerIconButton"
                  type="button"
                  className="button"
                  onClick={this.handleOpen}
                >
                  <GiHamburgerMenu className="trigger-icon" />
                </button>
              }
              onOpen={this.handleOpen}
              onClose={this.handleClose}
            >
              {close => (
                <div className="container">
                  <ul className="link-container">
                    <li className="link">
                      <AiFillHome className="icon" />
                      <Link
                        to="/"
                        onClick={() => {
                          close()
                          this.handleClose()
                        }}
                      >
                        Home
                      </Link>
                    </li>
                    <li className="link">
                      <BsInfoCircleFill className="icon" />
                      <Link
                        to="/about"
                        onClick={() => {
                          close()
                          this.handleClose()
                        }}
                      >
                        About
                      </Link>
                    </li>
                  </ul>
                  <button
                    type="button"
                    data-testid="closeButton"
                    className="button"
                    onClick={() => {
                      close()
                      this.handleClose()
                    }}
                  >
                    <IoMdClose className="trigger-icon" />
                  </button>
                </div>
              )}
            </Popup>
          </>
        </nav>
      </>
    )
  }
}

export default withRouter(Header)
