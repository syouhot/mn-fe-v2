'use client'

import { fetchGetRouteList, ILeftRoute } from '@/services/project';
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'


export default function LeftRoute() {
    const pathName = usePathname()
    const [currentRoute, setCurrentRoute] = useState<string>(pathName || '');
    const [leftRouteList, setLeftRouteList] = useState<ILeftRoute[]>([])
    useEffect(() => {
        const getData = async()=>{
            const res:ILeftRoute[] = await fetchGetRouteList()
            setLeftRouteList(res)
        }
        getData();
    }, [])
    return (
        <div className='space-y-4'>
            {
            leftRouteList.map((item: ILeftRoute,index:number) => 
                item.subMenu ? (
                    <div key={index}>
                        <div className='p-3'>{item.name}</div>
                        {item.subMenu.map(i=>(
                            <div className='p-3 ml-3' key={i.name}>{i.name}</div>
                        ))}
                    </div>
                ):(
                    <div key={index} className={`${currentRoute.includes(item.link)? 'bg-white border-b border-solid border-gray-400' : ''} p-3`}>{item.name}</div>
                )     
            )}
        </div>
    )
}
