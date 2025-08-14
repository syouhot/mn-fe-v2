"use client"
import { useEffect, useState } from "react";
import { getLaunchpadList, type Launchpad } from "@/services/launchpadService";
import { handleApiError } from "@/services";

export default function Launchpad() {
    // 获取列表数据
    const [launchpadList, setlaunchpadList] = useState<Launchpad[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string|null>(null);
    
    useEffect(()=>{
        const fetchLaunchpadList = async()=>{
            try {
                const data = await getLaunchpadList();
                setlaunchpadList(data);
            } catch (err) {
                console.error('err: ', err)
                setError(handleApiError(err));
            } finally {
                setLoading(false)
            }
        }
        fetchLaunchpadList();
    }, []);
    
    if (loading) {
        return (<div className="flex justify-center items-center ">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>)
    }
    if (error) return <div className='p-4 text-red-400'>Error: {error}</div>;
    return (
        <div className="project_wrapper p-10">
            <div className="h-12 top-0 z-9 sticky <lg:hidden">
                {/* <h1>projectt</h1> */}
            </div>
            <div className="flex-1 u-page-container relative">
                <div className="n-spin-container">
                    <div className="n-spin-content">
                        <div className="flex mb-3 items-center">
                            <div className="flex-1"></div>
                            <div className="n-select rounded-sm cursor-pointer u-dropdown-filter hover:bg-color-hover mr-4 min-w-37 w-auto">select</div>
                            <div className="rounded-sm cursor-pointer hover:bg-color-hover u-search-input relative overflow-hidden h-10 undefined  text-color2">search</div>
                        </div>
                        <div className="grid pb-6 gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
                            {launchpadList.map((launchpad, i)=>
                                <div key={i} className="bg-white border border-color-border rounded-sm cursor-pointer  top-0 overflow-hidden relative hover:bg-color-hover">
                                    <span className="u-tag-com u-tag-com__filled border top-4 right-4 absolute !border-color-border !text-color2">Live</span>
                                    <span className="block u-lazy-image-placeholder failed h-10.75rem h-10.75rem w-full"></span>
                                    <div className="p-6">
                                        <div className="flex mb-2 items-center">
                                            <span className="flex-1 mr-4 text-color1 truncate u-h3" title={launchpad.title}>{ launchpad.title }</span>
                                        </div>
                                        <div className="flex mb-2">
                                            <div className="flex-1 text-0.75rem">
                                                <div className="text-grey3  leading-6">Raise Goal </div>
                                                <div className="text-primary">
                                                    <span className="mr-1 u-h3">{ launchpad.raise_goal }</span>
                                                    <span className="u-h7"></span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="n-progress n-progress--line n-progress--default mb-2">
                                            <div className="w-full bg-gray-200 rounded-full h-1">
                                                <div className="bg-green-500 h-1 rounded-full" style={{width: `${launchpad.raise_balance *100/ launchpad.raise_goal}%`}}></div>
                                            </div>
                                        </div>
                                        <div className="flex mb-2 items-center">
                                            <div className="flex-1 u-h7">
                                                <span className="text-color1">{ launchpad.raise_balance }</span>
                                                <span className="ml-1 text-color3"></span>
                                            </div>
                                            <div className="text-right text-color1 u-num2">{ (launchpad.raise_balance / launchpad.raise_goal)*100 }%</div>
                                        </div>
                                        <div className="flex mt-3 justify-between u-h6">
                                            <span className="text-color3">Rate:</span>
                                            <span className="text-right text-color1">1={ launchpad.buy_price }</span>
                                        </div>
                                        <div className="flex mt-2 justify-between ">
                                            <span className="text-color3">Swap %:</span>
                                            <span className="text-right text-color1">{ launchpad.swap_percent }</span>
                                        </div>
                                    </div>
                                    <div className="border-[#F5F6FA] border-t-1 py-3 px-6 text-color3 u-h6">
                                        <div className="flex items-center">
                                            <span className="flex-1">Ends In：</span>
                                            <span className="text-primary">{ launchpad.end_time }</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}