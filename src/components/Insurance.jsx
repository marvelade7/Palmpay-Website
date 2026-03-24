import React from 'react'
import sec6 from '../assets/images/sec6.jpg'

const Insurance = () => {
    return (
        <>
            <div style={{ background: 'rgb(251, 249, 253)' }} className='section text-end'>
                <img src={sec6} className='secImg' />
                <div>
                    <h2>Life happens. Be covered.</h2>
                    <div className='p'>
                        <p style={{ color: 'rgb(73, 1, 129)' }} className=''>Get quick, reliable protection
for health, phones, and more -
no paperwork needed.</p>
                    </div>
                    <div className='sec-block'>
                        Interest paid daily. Withdraw anytime.
                    </div>
                </div>
            </div>
        </>
    )
}

export default Insurance