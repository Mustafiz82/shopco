import Link from 'next/link';
import React from 'react';

const UserLayout = ({ children }) => {
    return (
        <div>

            <div className="drawer drawer-open">
                <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />
                <div className="drawer-content">
                    {children}
                    {/* <label htmlFor="my-drawer-1" className="btn drawer-button">Open drawer</label> */}
                </div>
                <div className="drawer-side bg-black">
                    <label htmlFor="my-drawer-1" aria-label="close sidebar" className="drawer-overlay"></label>
                    <ul className="menu bg-base-200 space-y-2 min-h-full w-80 p-4">
                        {/* Sidebar content here */}
                        <Link href={"/dashboard"}>Dashboard</Link>
                        <Link href={"/dashboard/my-order"}>My Order</Link>
                        <Link href={"/dashboard"}>Cancelled Order</Link>
                        
                    </ul>
                </div>
            </div>

        </div>
    );
};

export default UserLayout;