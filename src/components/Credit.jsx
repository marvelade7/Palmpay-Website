import React from 'react'
import sec4 from '../assets/images/sec4.jpg'

const Credit = () => {
    return (
        <div style={{ background: 'rgb(251, 249, 253)' }} className='section text-end'>
            <img src={sec4} className='secImg' />
            <div>
                <h2>Get credit when you need it</h2>
                <div className='p'>
                    <p style={{ color: 'rgb(73, 1, 129)' }} className=''>With instant approval and
transparent pricing, credit on
PalmPay helps you move forward.</p>
                </div>
                <div className='sec-block'>
                    Fuel your next move
                </div>
            </div>
        </div>
    )
}

export default Credit