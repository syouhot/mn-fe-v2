"use client"
import { useEffect, useState } from "react";
import { getBountyList, type Bounty } from "@/services/bountyService";
import { handleApiError } from "@/services";

const statusMap = {
    1: 'Ready to work',
    2: 'Started working'
}

export default function Bounty() {
    const btnList = ['Ongothing', 'Others'];
    // 获取列表数据
    const [bountiesList, setbountiesList] = useState<Bounty[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string|null>(null);
    
    useEffect(()=>{
        const fretchBounties = async()=>{
            try {
                const data = await getBountyList();
                setbountiesList(data);
            } catch (err) {
                console.error('err: ', err)
                setError(handleApiError(err));
            } finally {
                setLoading(false)
            }
        }
        fretchBounties();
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
                        <div className="flex mb-3 items-end">
                            <div className="flex-1">
                                <div className="flex flex-wrap gap-2">
                                    {btnList.map((v,i) =>
                                        <span key={i}
                                        className="border px-1 u-tag-com u-tag-com__outlined text-color1 cursor-pointer hover:text-primary">{v}</span>
                                    )}
                                </div>
                            </div>
                            <div className="n-select rounded-sm cursor-pointer u-dropdown-filter hover:bg-color-hover mr-4 min-w-37 w-auto"></div>
                            <div className="rounded-sm cursor-pointer hover:bg-color-hover u-search-input relative overflow-hidden h-10 undefined  text-color2"></div>
                        </div>
                        {bountiesList.map((bounty, i)=>
                            <div key={i} className="flex items-center justify-between bg-white rounded-sm cursor-pointer border border-color-border mb-4 px-6 py-6 hover:bg-color-hover">
                                <div className="w-full">
                                    <div className="flex items-start">
                                        <div className="rounded border-1 border-color-border flex items-center failed h-15 mr-4 w-15"></div>
                                        <div className="flex-1 overflow-hidden">
                                            <div className="flex mb-2 w-full items-center justify-between">

                                                <div className="flex max-w-[80%] items-center">
                                                    <div className="u-h4 text-color1 truncate max-w-4/5">{ bounty.title }</div>
                                                    <span className="u-tag-com u-tag-com__outlined ml-4 text-color2">{ bounty.status }</span>
                                                </div>
                                                <div className="flex text-primary items-center">
                                                    <span className="mr-0.5 u-num1 ">{ bounty.reward.token1_amount }</span>
                                                    <span className="align-middle u-h7">{ bounty.reward.token1_symbol }</span>
                                                    <span className="mx-1 text-base ">+</span>
                                                    <span className="mr-0.5 u-num1 ">{ bounty.reward.token2_amount }</span>
                                                    <span className="align-middle u-h7">{ bounty.reward.token2_symbol }</span>
                                                </div>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                <span className="u-tag-com u-tag-com__outlined text-color1">{ bounty.skills[0].tag.name }</span>
                                            </div>
                                            <div className="flex mt-2.5 text-color3 items-center u-h7">
                                                <div className="flex flex-1 items-center">
                                                    <span className="ml-2 ">Stage</span>
                                                    <strong className=" mx-2">·</strong>
                                                    <span className="text-color3">Created jsut now</span>
                                                    <strong className=" mx-2">·</strong>
                                                    <span className="text-color3">{ bounty.applicant_count } Applicants</span>
                                                </div>
                                                <span>Deposit：</span>
                                                <span className="text-color1  truncate">
                                                    <span className="mr-1 u-num2">{ bounty.applicant_min_deposit }</span>
                                                    <span className="u-h7">{ bounty.deposit_contract_token_symbol }</span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

        </div>
    )
}