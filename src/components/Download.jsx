import React from 'react'
import phone from '../assets/images/phone.png'
import googlePlay from '../assets/images/googlePlay.png'
import appleStore from '../assets/images/appleStore.png'

const Download = () => {
    const h1 = {
        color: 'rgb(77, 6, 131)',
        fontSize: '3em'
    }
    return (
        <>
            <div style={{ background: 'rgb(251, 249, 253)', padding: '80px 170px 0', gap: '100px' }} className='download-sec d-flex align-items-center justify-content-center'>
                <img src={phone} className='phone-img' width='450' />
                <div>
                    <h2 style={h1} className='fw-bold '>Download the PalmPay app now  and discover a smarter way to bank</h2>
                    <div className='d-flex gap-4 mt-5 playstore'>
                        <img src={googlePlay} width="180" style={{ filter: 'invert()' }} />
                        <img src={appleStore} width="180" style={{ filter: 'invert()' }} />
                    </div>
                </div>
            </div>
            <div style={{ background: 'rgb(59, 33, 129)' }} className='download-sec2 d-flex justify-content-center align-items-center text-white py-4 px-3 gap-5'>
                <h3 style={{fontSize: '2.3em'}}>Join <b>40 million</b> users who love PalmPay</h3>
                <div className='d-flex gap-4 playstore'>
                    <img src={googlePlay} width="180" />
                    <img src={appleStore} width="180" />
                </div>
            </div>
        </>
    )
}

export default Download