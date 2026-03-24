import React from 'react'
import card from '../assets/images/card.png'

const Card = () => {
    return (
        <>
            <div style={{ background: 'rgb(221, 221, 250)' }} className='section'>
                <div>
                    <h2>A debit card that works</h2>
                    <div className='p'>
                        <p style={{color: 'rgb(73, 1, 129)'}} className=''>Shop online & in-store. Enjoy
lower fees and exclusive
merchant offers.</p>
                    </div>
                    <div className='sec-block'>
                        Transact & earn rewards daily!
                    </div>
                </div>
                <img src={card} className='secImg' />
            </div>
        </>
    )
}

export default Card