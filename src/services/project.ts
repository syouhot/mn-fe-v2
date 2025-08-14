export interface ProjectCardProps {
    id: number,
    text_1: string,
    text_2: string,
    text_3: string,
    text_4: string,
    text_5: string,
    text_6: string,
    text_7: string,
}
export async function projectCardList(type?:string) {
    const result = await fetch(`http://localhost:3000/api/startups?type=${type}`,{cache: 'no-cache'})
    const res = await result.json();
    return res.data as ProjectCardProps[];

}

export interface ILeftRoute {
    name: string,
    icon?: string,
    link: string,
    subMenu?: ILeftRoute[]
}
export async function fetchGetRouteList() {
    const result = await fetch("http://localhost:3000/api/tags/startup")
    const res = await result.json()
    return res.data as ILeftRoute[]
}