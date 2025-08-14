import React from 'react'
import { Koulen } from "next/font/google";
import { ProjectCardProps } from '@/services/project';
const koulen = Koulen({
    weight: "400",
    subsets: ["latin", "khmer"],
    display: "swap",
});
export default function ProjectCard2(props: {item:ProjectCardProps}) {
    const item :ProjectCardProps = props.item   
    return (
        <div className="flex flex-col gap-10 mt-10 w-[300px] h-[350px] border-1 border-gray-500 bg-white p-3 box-border">
            <div className="relative w-full h-full">
                <div className="flex flex-fow justify-between w-full">
                    <div className="relative w-[60px] h-[60px]">
                        <div className="border-1 border-gray-300 px-2 py-1 bg-[#bffb06] absolute w-full h-full top-1 left-1 z-0"></div>
                        <div className="border-1 border-gray-300 bg-white px-2 py-2 z-1 relative">
                            <img src="/assets/img/Group 24.png" alt="" />
                        </div>
                    </div>
                    <div className="flex flex-col gap-2 items-end h-[60px] pt-2">
                        <div className="text_bg_gray">{item.text_1}</div>
                        <div className="flex flex-row gap-2">
                            <img src="/assets/img/Frame.png" alt="" />
                            <div>{item.text_2}</div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-1 mt-8">
                    <div className={`${koulen.className} text-2xl`}>{item.text_3}</div>
                    <div className="text-base text-[#9E9E9E]">{item.text_4}</div>
                </div>
                <div className="flex flex-row justify-between items-center absolute bottom-0 w-full ">
                    <div className="flex flex-row gap-2 items-center">
                        <div>{item.text_5}</div>
                        <div className="text-[#9e9e9e] ">Connects</div>
                    </div>
                    <div className="flex flex-row gap-2">
                        <div className="text_bg_gray">{item.text_6}</div>
                        <div className="text_bg_gray">{item.text_7}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}
