import React from 'react'
import coatOfArm2 from '../assets/images/coatOfArm2.png'
import ndic2 from '../assets/images/ndic2.png'

const Licence = () => {
    const h2 = {
        fontSize: '3.7em',
        textShadow: '2px 5px 5px rgba(0,0,0,.3)',
        color: 'rgb(73, 1, 129)',
    }

    const hr = { 
        border: '2px solid rgb(73, 1, 129)',
        backgroundColor: 'rgb(27, 3, 46)',
        fontWeight: '900',
        transform: 'rotate(180deg)'
    }
    return (
        <>
            <div className='licence-sec' style={{ background: 'rgb(255, 255, 255)', padding: '70px 170px' }} >
                <h2 style={h2} className='text-center fw-bold'>Your money's safe space</h2>
                <div style={{ gap: '80px' }} className='licence-img-sec d-flex align-items-center justify-content-center mt-4'>
                    <div className='d-flex align-items-center gap-3 my-3'>
                        <div className='hero-bottom'>
                            <p style={{ color: 'rgb(73, 1, 129)', fontSize: '1.1em' }} className='m-0 fw-semibold'>Licensed</p>
                            <p style={{ color: 'rgb(73, 1, 129)', fontSize: '1.1em' }} className='m-0 fw-semibold'>By the CBN</p>
                        </div>
                        <img className='coat' src={coatOfArm2} style={{ width: '60px' }} />
                    </div>
                    <div className='d-flex align-items-center gap-3 my-3'>
                        <div className='hero-bottom'>
                            <p style={{ color: 'rgb(73, 1, 129)', fontSize: '1.1em' }} className='m-0 fw-semibold'>Deposits</p>
                            <p style={{ color: 'rgb(73, 1, 129)', fontSize: '1.1em' }} className='m-0 fw-semibold'>Insured by</p>
                        </div>
                        <img className='ndic2' src={ndic2} style={{ width: '100px' }} />
                    </div>
                </div>
                <div style={{color: 'rgb(77, 6, 131)'}} className='licence d-flex align-items-stretch justify-content-center gap-5 my-5'>
                    <div className='text-center  '>
                        <h3 className='fw-bold mb-3'>Licenced by the CBN</h3>
                        <p style={{fontSize: '1.2em'}}>We are fully licensed by the Central Bank of Nigeria, so you can bank with confidence knowing your money is always in safe hands.</p>
                    </div>
                    <hr style={hr} />
                    <div className='text-center  '>
                        <h3 className='fw-bold mb-3'>Reliable</h3>
                        <p style={{fontSize: '1.2em'}}>We safeguard your data and funds with advanced encryption, fraud detection, and multiple authentication layers.</p>
                    </div>
                    <hr style={hr} />
                    <div className='text-center  '>
                        <h3 className='fw-bold mb-3'>24/7 Support</h3>
                        <p style={{fontSize: '1.2em'}}>Our customer care and fraud desk are available 24/7, with in-app reporting tools for instant support whenever you need it.</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Licence