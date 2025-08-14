import { NextResponse } from "next/server";

export const revalidate = 0

const FinanceSubMenu = [
  { name: 'Fair Launchpads', url: '/launchpad/list' },
  { name: 'Sale Launchpads', url: '/sale-launchpad/list' }
];
export async function GET() {
  return NextResponse.json(
    {
      status:200,
      data: [
        { name: 'Project', link: '/project' },
        { name: 'Launchpad', subMenu: FinanceSubMenu },
        { name: 'Bounties', link: '/bounty/list' },
        { name: 'Governance', link: '/governance/list' },
      ]
    }
  )
}