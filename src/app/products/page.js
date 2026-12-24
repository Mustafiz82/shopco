import UpToDate from '@/components/Home/UpToDate';
import ProductClients from '@/components/product/ProductClients';
import React from 'react';

const page =  async () => {


    const res = await fetch("http://localhost:3001/product")
    const data = await res.json()

    console.log(data)
    return (
        <div>
            <ProductClients data={data}/>
            <UpToDate/>
        </div>
    );
};

export default page;