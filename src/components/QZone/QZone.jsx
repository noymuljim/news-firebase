import React from 'react';
import swiming from '../../assets/swimming.png'
import clsImg from '../../assets/class.png'
 import playimg from '../../assets/playground.png'

const QZone = () => {
    return (
        <div className='bg-base-200 p-3'>
            <h2 className='font-bold mb-5'>Q zone</h2>
            <div className='space-y-5'>
                <img className='mx-auto' src={swiming} alt="" />
                <img className='mx-auto'src={clsImg} alt="" />
                <img className='mx-auto'src={playimg} alt="" />
            </div>
        </div>
    );
};

export default QZone;