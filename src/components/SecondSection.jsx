import React from 'react'
import sec2 from '../assets/images/sec2.jpg'

const SecondSection = () => {
    return (
        <>
            <div style={{ background: 'rgb(221, 221, 250)' }} className='section'>
                <div>
                    <h2>Stop paying to send money</h2>
                    <div className='p'>
                        <p style={{ color: 'rgb(73, 1, 129)' }} className=''>PalmPay gives you
<span style={{color: 'rgb(184, 41, 255)'}}> unlimited free bank transfers</span>
- no daily limits, no hidden fees.</p>
                    </div>
                    <div className='sec-block'>
                        99.95% success rate within 10 seconds!
                    </div>
                </div>
                <img src={sec2} className='secImg' />
            </div>
        </>
    )
}

export default SecondSection