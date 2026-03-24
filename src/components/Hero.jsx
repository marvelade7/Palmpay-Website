import React from 'react'
import googlePlay from '../assets/images/googlePlay.png'
import appleStore from '../assets/images/appleStore.png'
import coatOfArm from '../assets/images/coatOfArm.png'
import ndic from '../assets/images/ndic.png'
import heroImg from '../assets/images/heroImg.png'
import heroBaseImg from '../assets/images/heroBaseImg.png'
import './Hero.css'

const Hero = () => {
    return (
        <>
            <div style={{gap: '100px'}} className="hero-section d-flex align-items-center justify-content-center">
                <div>
                    <h1 className='h1'>The Smarter Way</h1>
                    <h1 style={{marginBottom: '40px'}} className='h1'>to Bank is Here</h1>
                    <p className='fs-5 m-0'>Tools to help you pay, earn, save</p>
                    <p className='fs-5 m-0'>and grow - all in one app</p>
                    <div style={{marginTop: '40px', gap: '30px'}} className="d-flex playstore align-items-center">
                        <img src={googlePlay} style={{width: '200px'}} />
                        <img src={appleStore} style={{width: '200px'}} />
                    </div>
                    <div style={{gap: '50px'}} className='licence-hero d-flex align-items-center mt-4'>
                        <div className='d-flex align-items-center gap-3 my-3'>
                            <div className='hero-bottom'>
                                <p className='m-0'>Licensed</p>
                                <p className='m-0'>By the CBN</p>
                            </div>
                            <img src={coatOfArm} style={{width: '40px'}} />
                        </div>
                        <div className='d-flex align-items-center gap-3 my-3'>
                            <div className='hero-bottom'>
                                <p className='m-0'>Deposits</p>
                                <p className='m-0'>Insured by</p>
                            </div>
                            <img src={ndic} style={{width: '80px'}} />
                        </div>
                    </div>
                </div>
                <img className='hero-img' src={heroImg} style={{width: '350px'}} />
            </div>
            <div style={{backgroundColor: 'rgb(111, 6, 192)', padding: '20px '}} className='text-center'>
                <img className='hero-img2 mx-auto' src={heroBaseImg} style={{width: '900px'}} />
            </div>
        </>
    )
}

export default Hero