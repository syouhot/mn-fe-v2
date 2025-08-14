'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getProjectDetail, type ProjectDetails } from "@/services/projectService";
import { handleApiError } from "@/services";

export default function ProjectDetail() {
  const { id } = useParams(); // 客户端获取参数
  // 获取列表数据
  const [projectDetails, setprojectDetails] = useState<ProjectDetails>({
    name: '',
    overview: '',
    mission: '',
    kyc: '',
    contract_audit: '',
    id: 0,
    connected_total: 0,
    finance: {
      supply: 0,
      symbol: '',
      name: '',
      contract_address: ''
    }
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string|null>(null);
  
  useEffect(()=>{
    const fetchPosts = async()=>{
      try {
          const data = await getProjectDetail(id as string);
          setprojectDetails(data);
      } catch (err) {
          console.error('err: ', err)
          setError(handleApiError(err));
      } finally {
          setLoading(false)
      }
    }
    fetchPosts();
  }, [id]);
  
  if (loading) {
      return (<div className="flex justify-center items-center p-20">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>)
  }
  if (error) return <div className='p-4 text-red-400'>Error: {error}</div>;
  
  return (
    <div className="project_detail_wrapper">
      <div className="flex-1 u-page-container relative">
        <div className="n-spin-container">
          <div className="n-spin-content">
            <div className="flex gap-6 relative <lg:pt-10 <lg:block">
              <div className="flex flex-col px-4 text-color2 gap-2 <lg:flex-row <lg:px-0 top-0 right-[100%] absolute <lg:right-0">
                <div className="rounded-full flex justify-center items-center cursor-pointer bg-[#F0F0F0] h-6 text-center leading-7 w-6 hover:text-primary hover:bg-white hover:shadow"></div>
                <div className="rounded-full flex justify-center items-center cursor-pointer bg-[#F0F0F0] h-6 text-center leading-7 w-6 hover:text-primary hover:bg-white hover:shadow"></div>
                <div className="rounded-full flex justify-center items-center cursor-pointer bg-[#F0F0F0] h-6 text-center leading-7 w-6 hover:text-primary hover:bg-white hover:shadow"></div>
              </div>
              <div className="w-86 overflow-hidden <lg:w-auto">
                <div className="bg-white border rounded-sm mb-6 relative">
                  <div className="h-45 overflow-hidden">
                    <img  alt="" className="h-full object-cover w-full" />
                  </div>
                  <div className="px-6 -top-6 relative">
                    <div className="flex items-center justify-between">
                      <div className="rounded border-1 border-color-border flex items-center failed bg-white h-20 w-20 "></div>
                      <div className="rounded flex mt-2 py-0.25rem items-center">
                        <img  alt="" className="h-5 mr-2 w-5" />
                        <span className="u-h7 truncate text-color3 cursor-pointer hover:text-primary"></span>
                      </div>
                    </div>
                    <div className="mt-2">
                      <p className="mr-4 text-color1 inline-block u-h2">{ projectDetails.name }</p>
                      <span className="u-tag-com u-tag-com__outlined">ORG</span>
                      <p className="mt-4 text-color2 u-h6">{ projectDetails.mission }</p>
                      <div className="flex flex-wrap mt-5 gap-2">
                        <span className="u-tag-com u-tag-com__outlined text-color1"></span>
                      </div>
                      <div className="flex mt-6 gap-5 items-center">
                        <div className="text-color2 hover:text-color1 w-5 h-5"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="n-card n-card--bordered u-card mb-6">
                  <div className="n-card-header">
                    <div className="n-card-header__main">Overview</div>
                  </div>
                  <div className="n-card__content">
                    <div className="transition-all ease-linear duration-1000 overflow-hidden relative">
                      <p className="text-color2 u-h6 ">{ projectDetails.overview }</p>
                    </div>
                  </div>
                </div>
                <div className="n-card n-card--bordered u-card mb-6">
                  <div className="n-card-header">
                    <div className="n-card-header__main">Security</div>
                  </div>
                  <div className="n-card__content">
                    <div className="mb-2">
                      <a href="" className="flex text-color3 justify-end items-center hover:text-primary">
                        <span className="flex-1 text-color1 uh5">KYC</span>
                        <p className="max-w-58  truncate u-h6">{ projectDetails.kyc }</p>
                      </a>
                    </div>
                    <div className="mb-2">
                      <a href="" className="flex text-color3 justify-end items-center hover:text-primary">
                        <span className="flex-1 text-color1 uh5">AUDIT</span>
                        <p className="max-w-58  truncate u-h6">{ projectDetails.contract_audit }</p>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="n-card n-card--bordered u-card mb-6">
                  <div className="n-card-header">
                    <div className="n-card-header__main">Finance</div>
                  </div>
                  <div className="n-card__content">
                    <div className="absolute top-6.5 right-4 cursor-pointer hover:text-primary">Sale Token</div>
                    <div className="flex flex-col">
                      <div className="flex mt-4 items-center">
                        <p className=" font-medium tracking-normal  text-[14px] w-32 overflow-hidden">Launch Network ：</p>
                        <p className="flex-1 tracking-normal u-h5 overflow-hidden text-color3 ">Ethereum</p>
                      </div>
                      <div className="flex mt-4 items-center">
                        <p className=" font-medium tracking-normal  text-[14px] w-32 overflow-hidden">Token Name ：</p>
                        <p className="flex-1 tracking-normal u-h5 overflow-hidden text-color3 ">{ projectDetails.finance.name }</p>
                      </div>
                      <div className="flex mt-4 items-center">
                        <p className=" font-medium tracking-normal  text-[14px] w-32 overflow-hidden">Token Symbol ：</p>
                        <p className="flex-1 tracking-normal u-h5 overflow-hidden text-color3 ">{ projectDetails.finance.symbol }</p>
                      </div>
                      <div className="flex mt-4 items-center">
                        <p className=" font-medium tracking-normal  text-[14px] w-32 overflow-hidden">Token Supply ：</p>
                        <p className="flex-1 tracking-normal u-h5 overflow-hidden text-color3 ">{ projectDetails.finance.supply }</p>
                      </div>
                      <div className="flex mt-4 items-center">
                        <p className=" font-medium tracking-normal  text-[14px] w-32 overflow-hidden">Token Concract ：</p>
                        <div className="flex-1 tracking-normal u-h5 overflow-hidden text-color3 text-color2">
                          <div className="u-address !inline-flex">
                            <a href="" className="u-address__link">{ projectDetails.finance.contract_address }</a>
                            <span className="u-address__copy"></span>
                          </div>
                        </div>
                      </div>
                      <div className="border-color-border  border-t-1 mt-6">
                        <div className="my-6 text-color3 u-h5">Wallet</div>
                        <div className="flex mb-2">
                          <p className=" font-medium mr-2  tracking-normal text-[14px] w-30 overflow-hidden truncate">Liquidity Pool</p>
                          <div className="u-address text-color2">
                            <a href="" className="u-address__link"></a>
                            <span className="u-address__copy"></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="n-card n-card--bordered u-card mb-6">
                  <div className="n-card-header">
                    <div className="n-card-header__main" role="heading">Connect ({ projectDetails.connected_total })</div>
                  </div>
                </div>
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="n-card n-card--bordered u-card mb-6">
                  <div className="n-card__content">
                    <div className="bg-[#FAFAFA] p-4 ">
                      <p className="border-color-border flex border-b-1 pb-4 items-center ">
                        <span className="ml-5 u-h4">Create a proposal</span>
                      </p>
                      <div className="flex mt-4 items-center justify-between">
                        <div className="text-color2 u-h6">
                          <div><strong className="mr-2">·</strong>Create your first proposal to govern your project.</div>
                        </div>
                        <button className="n-button n-button--primary-type n-button--large-type n-button--ghost bg-[#ffffff] h-8 min-w-25.75 u-num1">
                          <span className="n-button__content">Go to create</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}