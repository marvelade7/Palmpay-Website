import React from 'react'
import sec3 from '../assets/images/sec3.jpg'

const Savings = () => {
    return (
        <div style={{ background: 'rgb(251, 249, 253)' }} className='section text-end'>
            <img src={sec3} className='secImg' />
            <div>
                <h2>Earn up to 20% on your savings</h2>
                <div className='p'>
                    <p style={{color: 'rgb(73, 1, 129)'}} className=''>You work hard for your money. We work just as hard for you. Pick from <span style={{color: 'rgb(184, 41, 255)'}}> flexible and fixed plans</span> to help you reach your goals faster.</p>
                </div>
                <div className='sec-block'>
                    Interest paid daily. Withdraw anytime.
                </div>
            </div>
        </div>
    )
}

export default Savings