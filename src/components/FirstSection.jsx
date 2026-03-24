import React from 'react'
import firstSectionImg from '../assets/images/firstSectionImg.png'

const FirstSection = () => {
    const h2 = {
        textAlign: 'center',
        fontSize: '3em',
        fontWeight: '700',
        textShadow: '2px 10px 10px rgba(0, 0, 0, 0.4);',
        color: 'rgb(73, 1, 129)'
    }

    const firstSection = {
        backgroundColor: 'rgb(251, 249, 253)',
        padding: '70px 250px',
    }

    const cards = {

    }
    return (
        <>
            <div className='firstSection' style={firstSection}>
                <h2 style={h2}>Built For People Going Places</h2>
                <p className='text-center fs-4' style={{ color: 'rgb(143, 0, 255)' }}>Earn more, save smarter, and level up your life</p>
                <div style={{gap: '150px'}} className='d-flex mt-5 justify-content-center align-items-center first-sec'>
                    <div className='d-flex flex-column gap-3 section-card'>
                        <div>
                            <h4>Unlimited Free Transfers</h4>
                            <p>Fast, free & reliable transfers to other PalmPay users and banks</p>
                        </div>
                        
                        <div>
                            <h4>Up to 20% Savings Interest</h4>
                            <p>Earn interest daily, withdraw anytime</p>
                        </div>
                        
                        <div>
                            <h4>Cashback on bills & more</h4>
                            <p>Get rewarded for your everyday spending</p>
                        </div>
                    </div>
                    <img className='first-sec-img' src={firstSectionImg} style={{width: '400px'}} />
                </div>
            </div>
        </>
    )
}

export default FirstSection