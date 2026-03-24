import React from 'react'
import './Navbar.css'
import logo from '../assets/images/logo.png'
import flag from '../assets/images/flag.png'

// src\assets\images\logo.png
const Navbar = () => {
	return (
		<>
			<nav id='navbar' className="navbar navbar-expand-lg bg-white">
				<div className="container-fluid">
					<img src={logo} alt="" style={{ width: '150px' }} className="navbar-brand logo" />
					<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
						<span className="navbar-toggler-icon"></span>
					</button>
					<div className="collapse navbar-collapse" id="navbarText">
						<ul className="navbar-nav mx-auto mb-2 mb-lg-0">
							<li className="nav-item me-4 pd-3 fw-semibold">
								<a className="nav-link active" aria-current="page" href="#">Company</a>
							</li>
							<li className="nav-item me-4 pd-3 fw-semibold">
								<a className="nav-link active" href="#">Personal</a>
							</li>
							<li className="nav-item me-4 pd-3 fw-semibold">
								<a className="nav-link active" href="#">Business</a>
							</li>
							<li className="nav-item me-4 pd-3 fw-semibold">
								<a className="nav-link active" href="#">Impact</a>
							</li>
							<li className="nav-item me-4 pd-3 fw-semibold">
								<a className="nav-link active" href="#">Newsroom</a>
							</li>
						</ul>
						<div className="d-flex align-items-center gap-3">
							<button style={{ backgroundColor: 'rgb(109, 70, 219)' }} className='btn py-1 px-4 rounded-5 text-white fw-semibold border-none'>Log in</button>
							<div className="nav-item dropdown">
								<button
									className="nav-link d-flex align-items-center gap-2 w-100 border py-1 px-3 rounded-5 border-2 dropdown-toggle btn btn-link text-decoration-none"
									type="button"
									data-bs-toggle="dropdown"
									aria-expanded="false"
								>
									<img src={flag} style={{width: '20px'}} />
									<p className='m-0'>Nigeria</p>
								</button>
								<ul className="dropdown-menu">
									<li><a className="dropdown-item disabled" href="#">Select Region</a></li>
									<li><a className="dropdown-item" href="#">Global</a></li>
									<li><a className="dropdown-item" href="#">Nigeria</a></li>
									<li><a className="dropdown-item" href="#">Tanzania</a></li>
									<li><a className="dropdown-item" href="#">Ghana</a></li>
									<li><a className="dropdown-item" href="#">Pakistan</a></li>
									<li><a className="dropdown-item" href="#">Bangladesh</a></li>
									<li><a className="dropdown-item" href="#">Uganda</a></li>
									<li><a className="dropdown-item" href="#">Philipines</a></li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</nav>
		</>
	)
}

export default Navbar