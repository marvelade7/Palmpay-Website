import React from 'react'
import footerLogo from '../assets/images/footerLogo.png'
import coat from '../assets/images/coat.png'
import pci from '../assets/images/pci.png'
import ndic_2 from '../assets/images/ndic_2.png'
import ndpc from '../assets/images/ndpc.png'
import fccpc from '../assets/images/fccpc.png'
import '/node_modules/bootstrap-icons/font/bootstrap-icons.css'

const Footer = () => {
    return (
        <>
            <div style={{ padding: '50px 170px' }} className='bg-dark text-white footer'>
                <div className='d-flex gap-5 justify-content-between align-items-start footer-content'>
                    <div className='d-flex flex-column gap-3'>
                        <img className='mb-3' src={footerLogo} width='150' />
                        <img src={coat} width='150' />
                        <img src={pci} width='150' />
                        <img src={ndic_2} width='150' />
                        <img src={ndpc} width='150' />
                        <img src={fccpc} width='150' />
                    </div>

                    <div className='footer-links d-flex flex-column gap-2'>
                        <h5 className='mb-3 fw-semibold'>Personal</h5>
                        <p>PalmPay App</p>
                        <p>Send and Receive Money</p>
                        <p>Bill Payment</p>
                        <p>Buy and Shop</p>
                    </div>

                    <div className='footer-links d-flex flex-column gap-2'>
                        <h5 className='mb-3 fw-semibold'>Business</h5>
                        <p>Payin</p>
                        <p>Payouot</p>
                        <p>POS</p>
                        <p>Pay with transfer</p>
                        <p>Business account</p>
                        <p>Management</p>
                        <p>Agent Network</p>
                    </div>

                    <div className='footer-links d-flex flex-column gap-2'>
                        <h5 className='mb-3 fw-semibold'>Company</h5>
                        <p>About</p>
                        <p>Blog</p>
                        <p>POS</p>
                        <p>Press and Media</p>
                        <p>Contact</p>
                        <p>Careers</p>
                    </div>

                    <div className='footer-links d-flex flex-column gap-2'>
                        <h5 className='mb-3 fw-semibold'>Legal</h5>
                        <p>Privacy policy</p>
                        <p>Terms & Conditions</p>
                        <p>Complaints</p>
                        <p>Loan Privacy Policy</p>
                    </div>
                </div>
                <div className='d-flex gap-3 social-media justify-content-between my-4'>
                    <p className='m-0'>&copy; 2026 PalmPay. All rights reserved.</p>
                    <div className='d-flex align-items-center gap-4'>
                        <i class='bi bi-instagram text-white fs-5'></i>
                        <i class='bi bi-facebook text-white fs-5'></i>
                        <i class='bi bi-twitter text-white fs-5'></i>
                        <i class='bi bi-linkedin text-white fs-5'></i>
                    </div>
                </div>
                <hr className='my-5' />
                <p>PalmPay is a financial service provided by PalmPay Limited, licensed and regulated by the Central Bank of Nigeria (CBN). Deposits are insured by the Nigerian Deposit Insurance Corporation (NDIC). Loan services on PalmPay are provided by Flexi Microfinance Bank Limited, licensed by the Central Bank of Nigeria (CBN). We empower individuals and businesses with payments solutions, high-yield investment opportunities, and easy-to-use tools for financial management. We are a global company with a presence in Nigeria, Ghana, Tanzania, and the United Kingdom.</p>
            </div>
        </>
    )
}

export default Footer