'use client'
import { Koulen } from "next/font/google";
import { projectCardList, ProjectCardProps } from "@/services/project"
const koulen = Koulen({
    weight: "400",
    subsets: ["latin", "khmer"],
    display: "swap",
});
import Image from "next/image"
import { useEffect, useMemo, useState } from "react";
import ProjectCard2 from "@/components/ProjectCard2";
const buttonList = [
    "区块链基础协议", "去中心化存储", "DAO治理"
]
export default function Project() {
    const [active, setActive] = useState(0)
    const [cardList, setCardList] = useState<ProjectCardProps[]>([])
    const [type, setType] = useState<string>("0")
    useEffect(() => {
        const getData = async ()=>{
            const result:ProjectCardProps[] =await projectCardList(type)
            setCardList(result)        
        }
        getData()
    }, [type])
    const handleClick = (index:number)=>{
        setActive(index)
        setType(index.toString())  
    }
    return (
        <div className="p-10">
            <div className="flex flex-row justify-between items-center">
                <div className="flex flex-col">
                    <div className="flex flex-row relative">
                        <Image src="/assets/img/Group 19.png" width={25} height={25} alt="Group19" className="object-contain absolute top-2 left-0" />
                        <div className="flex flex-col ml-8">
                            <div className={`${koulen.className} text-4xl`}>project</div>
                            <div className="text-base text-[#9E9E9E]">Place auxiliary copy here，Place auxiliary copy herePlace auxiliary copy herePlace auxiliary copy herePlace auxiliary copy herePlace auxiliary copy herePlace auxiliary copy here</div>
                        </div>
                    </div>
                    <div className="relative mt-10 ml-8 flex flex-row gap-4">
                        {
                            buttonList.map((item, index) =>
                                <div key={index} className="relative cursor-pointer">
                                    <div onClick={() => handleClick(index)} className={`${index === active ? 'text-black border-black ' : 'text-gray-300 border-gray-300'} w-40 h-10 bg-white  text-center border-2  pt-2 
              [clip-path:polygon(0_0,100%_0,100%_calc(100%-15px),calc(100%-15px)_100%,0_100%)] `}
                                    >{item}</div>
                                    {index === active &&
                                        <div className="bg-[#befa09] z-[-1] w-full h-full absolute top-1 [clip-path:polygon(0_0,100%_0,100%_calc(100%-15px),calc(100%-15px)_100%,0_100%)]"></div>
                                    }
                                </div>
                            )
                        }
                    </div>
                </div>
                <Image src="/assets/img/Group 225.png" width={200} height={166} alt="Group 225" />
            </div>
            <div className="flex flex-row gap-4 flex-wrap pl-8">
                {
                    cardList.map((item, index) =>
                        <ProjectCard2 item={item} key={index} />
                    )
                }
            </div>
        </div>
    )
}
