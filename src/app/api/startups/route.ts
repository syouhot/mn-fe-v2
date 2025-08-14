import { NextResponse } from "next/server";
export const revalidate = 0

function makeData() {
    const arr = []
    for (let index = 0; index < 8; index++) {
        arr.push({
            id: index,
            text_1: "NGO",
            text_2: "Ethereum",
            text_3: "dex protocol",
            text_4: "构建去中心化交易协议",
            text_5: "85",
            text_6: "KYC",
            text_7: "AUDIT",
        })
    }
    return arr
}
function typeData(type: string) {
    const data = {
        "0": [0, 1, 2, 3, 4, 5, 6, 7],
        "1": [0, 1, 2],
        "2": [4, 5, 6, 7]
    }[type] || []
    return data
}
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")||""


    const dataList = makeData()
    const typeList = typeData(type) 
    const result= dataList.filter(i=> typeList.includes(i.id))
    return NextResponse.json(
        {
            status: 200,
            data: result
        }
    )
}