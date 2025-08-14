"use client"
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getProjectList, type Project } from "@/services/projectService";
import { handleApiError } from "@/services";

export default function Project() {
    const router = useRouter()
    const handleClickItem = (id: number) =>{
        router.push(`/project/${id}`)
    }
    const btnList = ['区块链基础协议', '去中心化存储', 'DAO治理'];
    // 获取列表数据
    const [projectList, setprojectList] = useState<Project []>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string|null>(null);
    
    useEffect(()=>{
        const fetchPosts = async()=>{
            try {
                const data = await getProjectList();
                setprojectList(data);
            } catch (err) {
                console.error('err: ', err)
                setError(handleApiError(err));
            } finally {
                setLoading(false)
            }
        }
        fetchPosts();
    }, []);
    
    if (loading) {
        return (<div className="flex justify-center items-center p-20">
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
                <div className="flex mb-3 items-center ">
                    <div className="flex-1">
                        <div className="flex flex-wrap gap-2">
                            {btnList.map((v,i) =>
                                <span key={i}
                                className="border px-1 u-tag-com u-tag-com__outlined text-color1 cursor-pointer hover:text-primary">{v}</span>
                            )}
                        </div>
                    </div>
                </div>
                <div className="grid pb-6 gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
                    {projectList.map((project, i)=>
                        <div key={i} className="bg-white border border-color-border rounded-sm cursor-pointer h-90 top-0 relative hover:bg-color-hover"
                            onClick={()=> handleClickItem(project.id)}>
                            <div className="p-6">
                                <div className="flex items-center"></div>
                                <div className="mt-12 mb-1 text-color1 truncate u-h3">{ project.name }</div>
                                <p className="mb-2 text-color3 break-all u-h6 line-clamp-3">{ project.mission }</p>
                                <div className="right-6 bottom-6 left-6 absolute">
                                    <div className="flex items-center">
                                        <span className="h-4 px-2 text-color2 inline-block u-h7">
                                            <strong className="mr-0.2rem text-color3 px-1">{ project.connected_total }</strong>Connects
                                        </span>
                                        <div className="flex-1"></div>
                                        <span className="border px-1 u-tag-com u-tag-com__outlined text-color2">KYC</span>
                                        <span className="border px-1 u-tag-com u-tag-com__outlined ml-2 text-color2">AUDIT</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}