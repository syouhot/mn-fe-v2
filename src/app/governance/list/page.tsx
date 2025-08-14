"use client"
import { useEffect, useState } from "react";
import { getGovernanceList, type Governance } from "@/services/governanceService";
import { handleApiError } from "@/services";

export default function Governance() {
    const btnList = ['gov1', 'gov2'];
    // 获取列表数据
    const [proposalsList, setproposalsList] = useState<Governance[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string|null>(null);
    
    useEffect(()=>{
        const fetchproposalList = async()=>{
            try {
                const data = await getGovernanceList();
                setproposalsList(data);
            } catch (err) {
                console.error('err: ', err)
                setError(handleApiError(err));
            } finally {
                setLoading(false)
            }
        }
        fetchproposalList();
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
                            <div className="flex-1"></div>
                            <div className="n-select rounded-sm cursor-pointer u-dropdown-filter hover:bg-color-hover mr-4 min-w-37 w-auto">select</div>
                            <div className="rounded-sm cursor-pointer hover:bg-color-hover u-search-input relative overflow-hidden h-10 undefined  text-color2">search</div>
                        </div>
                        {proposalsList.map((proposal, i)=>
                            <div key={i} className="bg-white rounded-sm cursor-pointer flex mb-5 py-4 px-4 border-1 hover:bg-color-hover">
                                <div className="rounded border-1 border-color-border flex items-center failed h-15 mr-4 w-15"></div>
                                <div className="flex-1 overflow-hidden">
                                    <div className="flex items-center">
                                        <div className="flex-1 text-color3 u-h7">
                                            { proposal.comer_id }
                                            <span className="px-2">by</span>
                                            <span className="text-color2 hover:text-primary">{ proposal.comer.name }</span>
                                        </div>
                                        <div className="u-tag-com u-tag-com__outlined">{ proposal.comer.activation ? 'Active' : 'Inactive' }</div>
                                    </div>
                                    <div className="mt-2 mb-1 max-w-9/10 text-color1 truncate u-h4">{ proposal.title }</div>
                                    <div className="text-color2 u-h6 line-clamp-2">{ proposal.description }</div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}