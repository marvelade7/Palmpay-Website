import React from 'react'
import sec5 from '../assets/images/sec5.jpg'

const Cashback = () => {
    return (
        <>
            <div style={{ background: 'rgb(221, 221, 250)' }} className='section'>
                <div>
                    <h2>Cashback on bills & more</h2>
                    <div className='p'>
                        <p style={{ color: 'rgb(73, 1, 129)' }} className=''>From airtime and bills to shopping,
get extra value when paying with
PalmPay.</p>
                    </div>
                    <div className='sec-block'>
                        Transact & earn rewards daily!
                    </div>
                </div>
                <img src={sec5} className='secImg' />
            </div>
        </>
    )
}

export default Cashback