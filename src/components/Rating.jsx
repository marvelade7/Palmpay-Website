import React from 'react'
import googlePlay from '../assets/images/googlePlay.png'
import appleStore from '../assets/images/appleStore.png'

const Rating = () => {
    return (
        <>
            <div className='rating-sec' style={{ background: 'rgb(230, 197, 255)', padding: '70px 170px' }} >
                <h2 style={{ color: 'rgb(73, 1, 129)', fontSize: '2.8em' }} className='text-center fw-bold'>Loved by 40 Million Users
                </h2>
                <p style={{ color: 'rgb(73, 1, 129)' }} className="text-center fs-5 w-50 mx-auto">We are the highest-rated fintech app in Africa, with a 4.6*
                    rating on the Google Play Store across 1.09 million reviews.</p>
                <div style={{ gap: '80px' }} className='d-flex align-items-center justify-content-center mt-4'>

                </div>
                <div style={{}} className='review d-flex align-items-stretch justify-content-center gap-5 my-5'>
                    <div style={{ width: '400px' }} className='bg-white rounded-5 py-4 px-4'>
                        <div className='d-flex align-items-center gap-2'>
                            <img src="" alt="" />
                            <p className='m-0'>Olamide Michael Olatunji</p>
                        </div>
                        <div className='d-flex align-items-center gap-2 my-3'>
                            <i className='bi bi-5star'></i>
                            <span>8/8/24</span>
                        </div>
                        <p className='m-0'>PalmPay has been a game changer for me. Transactions are always fast and reliable, and I love the convenience of paying bills and sending money instantly without stress. The app is very easy to use, and the cashback rewards make it even better. Their loan and savings options are also quite helpful. Overall, PalmPay makes digital banking simple, quick, and rewarding. I highly recommend it!</p>
                    </div>

                    <div style={{ width: '400px' }} className='bg-white rounded-5 py-3 px-4'>
                        <div className='d-flex align-items-center gap-2'>
                            {/* <div style={{padding: '3px 10px', background: 'rgb(123, 86, 199)', borderRadius: '50%',}} className='fs-5 fw-semibold text-white m-0'>A</div> */}
                            <p className='m-0'>Anna</p>
                        </div>
                        <div className='d-flex align-items-center gap-2 my-3'>
                            <i className='bi bi-5star'></i>
                            <span>8/8/24</span>
                        </div>
                        <p className='m-0'>One of the best banking apps at the moment. Quick transactions, PalmPoints, betting discounts, and Coupon that reward users. In fact, it's the only banking app with so many benefits for its users. For me, it's PalmPay forever. Highly recommended for an amazing banking experience.</p>
                    </div>
                </div>
                <div className='playstore d-flex justify-content-center gap-4 '>
                    <img src={googlePlay} width="200" style={{ filter: 'invert()' }} />
                    <img src={appleStore} width="200" style={{ filter: 'invert()' }} />
                </div>
            </div>
        </>
    )
}

export default Rating