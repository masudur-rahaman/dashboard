import { Upload, Filter, Eye } from "lucide-react";
import StatCard from "./StatCard";
import Level1Icon from "../assets/Group 1686554464.png";

const agencies = [
  {
    userId: "0012300",
    name: "StartHost...",
    level: "Lv1",
    diamonds: "100M",
    beans: "100K",
    coinSell: "14K",
    coinBuy: "100K",
    location: "Bangladesh",
    status: "active",
  },
  {
    userId: "00122301",
    name: "Elite Broa...",
    level: "Lv1",
    diamonds: "100K",
    beans: "100K",
    coinSell: "120K",
    coinBuy: "100M",
    location: "Bangladesh",
    status: "active",
  },
  {
    userId: "001",
    name: "Premium..",
    level: "Lv1",
    diamonds: "100K",
    beans: "100M",
    coinSell: "90K",
    coinBuy: "100M",
    location: "Bangladesh",
    status: "active",
  },
  {
    userId: "09401",
    name: "StartHost...",
    level: "Lv1",
    diamonds: "100K",
    beans: "100K",
    coinSell: "99K",
    coinBuy: "100K",
    location: "Bangladesh",
    status: "active",
  },
  {
    userId: "0091",
    name: "StartHost...",
    level: "Lv1",
    diamonds: "100K",
    beans: "100K",
    coinSell: "100K",
    coinBuy: "100K",
    location: "Bangladesh",
    status: "active",
  },
  {
    userId: "001100",
    name: "Premium...",
    level: "Lv1",
    diamonds: "100K",
    beans: "100K",
    coinSell: "100K",
    coinBuy: "100K",
    location: "Bangladesh",
    status: "active",
  },
];

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-4 pr-8 ">
      <div className="bg-[#BCC5D7] rounded-3xl p-6 border  border-gray-300 ">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-3.5 ">
          <div className="flex flex-col gap-2">
            <h1 className="text-gray-900 text-2xl md:text-[27px] font-bold">
              Dashboard
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              Manage your app from your dashboard
            </p>
          </div>

          <button className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-gray-300 bg-[#2F2E2E03] shadow-[0px_4px_31.1px_0px_rgba(0,0,0,0.25)] hover:shadow-[0px_4px_31.1px_0px_rgba(0,0,0,0.35)] transition-all duration-200 active:scale-[0.98] group">
            <span className="text-gray-800 font-medium text-sm md:text-base group-hover:text-[#2F2E2E] ">
              Export Data
            </span>
            <Upload className="w-5 h-5 md:w-6 md:h-6 text-gray-600 group-hover:text-[#2F2E2E]" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6  ">
          <StatCard
            title="Total Agencies"
            value="3"
            change="+3 this month"
            bgColor="#EAE7F8"
            iconBgColor="#CCB3EC"
            icon={
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21.1012 25.0577H26.3765C26.7263 25.0577 27.0618 24.9187 27.3091 24.6714C27.5564 24.4241 27.6954 24.0886 27.6954 23.7389V22.42C27.6954 21.3707 27.2785 20.3644 26.5365 19.6224C25.7946 18.8804 24.7882 18.4636 23.7389 18.4636H21.1012M18.1523 13.1882C18.6865 13.7855 19.3895 14.2065 20.1681 14.3955C20.9468 14.5844 21.7645 14.5325 22.5131 14.2466C23.2616 13.9607 23.9057 13.4543 24.3601 12.7943C24.8145 12.1343 25.0578 11.3519 25.0578 10.5506C25.0578 9.74931 24.8145 8.96691 24.3601 8.30692C23.9057 7.64694 23.2616 7.14048 22.5131 6.85456C21.7645 6.56865 20.9468 6.51675 20.1681 6.70574C19.3895 6.89473 18.6865 7.3157 18.1523 7.91294M3.95648 23.7389V22.42C3.95648 21.3707 4.37332 20.3644 5.11531 19.6224C5.85729 18.8804 6.86364 18.4636 7.91296 18.4636H13.1883C14.2376 18.4636 15.2439 18.8804 15.9859 19.6224C16.7279 20.3644 17.1447 21.3707 17.1447 22.42V23.7389C17.1447 24.0886 17.0058 24.4241 16.7585 24.6714C16.5111 24.9187 16.1757 25.0577 15.8259 25.0577H5.27531C4.92553 25.0577 4.59009 24.9187 4.34276 24.6714C4.09543 24.4241 3.95648 24.0886 3.95648 23.7389ZM14.5071 10.5506C14.5071 11.5999 14.0903 12.6063 13.3483 13.3483C12.6063 14.0902 11.5999 14.5071 10.5506 14.5071C9.50129 14.5071 8.49495 14.0902 7.75296 13.3483C7.01098 12.6063 6.59414 11.5999 6.59414 10.5506C6.59414 9.50127 7.01098 8.49493 7.75296 7.75294C8.49495 7.01096 9.50129 6.59412 10.5506 6.59412C11.5999 6.59412 12.6063 7.01096 13.3483 7.75294C14.0903 8.49493 14.5071 9.50127 14.5071 10.5506Z"
                  stroke="white"
                  strokeWidth="2.63765"
                  strokeLinecap="round"
                />
              </svg>
            }
          />

          <StatCard
            title="Total Coin Sales"
            value="5.3M"
            change="+3 this month"
            bgColor="#E4F1FA"
            iconBgColor="#9FBAE5"
            icon={
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M25.0577 26.3765H6.59414C5.89459 26.3765 5.22369 26.0986 4.72903 25.604C4.23438 25.1093 3.95648 24.4384 3.95648 23.7389V11.8694C3.95648 11.1699 4.23438 10.499 4.72903 10.0043C5.22369 9.50968 5.89459 9.23178 6.59414 9.23178H25.0577C25.7573 9.23178 26.4282 9.50968 26.9228 10.0043C27.4175 10.499 27.6954 11.1699 27.6954 11.8694V23.7389C27.6954 24.4384 27.4175 25.1093 26.9228 25.604C26.4282 26.0986 25.7573 26.3765 25.0577 26.3765Z"
                  stroke="#F6F6F6"
                  strokeWidth="1.97824"
                />
                <path
                  d="M21.7607 18.4636C21.5858 18.4636 21.4181 18.3941 21.2944 18.2704C21.1707 18.1468 21.1013 17.979 21.1013 17.8042C21.1013 17.6293 21.1707 17.4615 21.2944 17.3379C21.4181 17.2142 21.5858 17.1447 21.7607 17.1447C21.9356 17.1447 22.1033 17.2142 22.2269 17.3379C22.3506 17.4615 22.4201 17.6293 22.4201 17.8042C22.4201 17.979 22.3506 18.1468 22.2269 18.2704C22.1033 18.3941 21.9356 18.4636 21.7607 18.4636Z"
                  fill="#F6F6F6"
                  stroke="#F6F6F6"
                  strokeWidth="1.97824"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M23.7389 9.23179V7.38939C23.7388 6.98517 23.6458 6.58639 23.467 6.22383C23.2883 5.86128 23.0286 5.54465 22.7081 5.29841C22.3875 5.05216 22.0147 4.88288 21.6183 4.80365C21.2219 4.72441 20.8126 4.73733 20.422 4.84142L5.91494 8.70954C5.35319 8.85924 4.85663 9.19033 4.50246 9.65135C4.14829 10.1124 3.95635 10.6775 3.95648 11.2588V11.8694"
                  stroke="#F6F6F6"
                  strokeWidth="1.97824"
                />
              </svg>
            }
          />

          <StatCard
            title="Avg Commission"
            value="10.0%"
            change="+3 this month"
            bgColor="#D8FFDF"
            iconBgColor="#95CFA4"
            icon={
              <svg
                width="29"
                height="29"
                viewBox="0 0 29 29"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.51685 14.0675C8.20582 14.0675 18.7564 11.7227 23.446 3.51688"
                  stroke="#344054"
                  strokeWidth="1.1254"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18.7565 3.51688H23.446L24.6181 8.20585"
                  stroke="#344054"
                  strokeWidth="1.1254"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7.03372 24.6181H3.51685V19.9291H7.03372V24.6181ZM16.4122 17.5844H12.8954V24.6181H16.4122V17.5844ZM25.7902 12.8954H22.2733V24.6181H25.7902V12.8954Z"
                  stroke="#306CFE"
                  strokeWidth="1.1254"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
          <div className="flex-1 w-full">
            <input
              type="text"
              placeholder="Search by agency ID or name"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-[#BCC5D7] focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500 text-sm"
            />
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-white/78 via-white/78 to-white/78 border border-white/30 hover:opacity-90 transition-opacity">
              <Filter className="w-5 h-5 text-[#f87171]" />
              <span className="text-[#ef4444] font-medium">Filter</span>
            </button>

            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF9080] text-white hover:opacity-90 transition-opacity font-medium">
              Add Agency
            </button>
          </div>
        </div>

        <div className="w-full rounded-3xl border border-gray-200 bg-[#BCC5D7] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-[#BCC5D7]">
                  <th className="px-6 py-3 text-left text-gray-600 font-semibold">
                    User ID
                  </th>
                  <th className="px-4 py-3 text-left text-gray-600 font-semibold">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left text-gray-600 font-semibold">
                    Level
                  </th>
                  <th className="px-4 py-3 text-left text-gray-600 font-semibold">
                    Diamonds
                  </th>
                  <th className="px-4 py-3 text-left text-gray-600 font-semibold">
                    Beans
                  </th>
                  <th className="px-4 py-3 text-left text-gray-600 font-semibold">
                    Coin Sell
                  </th>
                  <th className="px-4 py-3 text-left text-gray-600 font-semibold">
                    Coin Buy
                  </th>
                  <th className="px-4 py-3 text-left text-gray-600 font-semibold">
                    Location
                  </th>
                  <th className="px-4 py-3 text-left text-gray-600 font-semibold">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-gray-600 font-semibold">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {agencies.map((agency, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-gray-800 font-medium">
                      {agency.userId}
                    </td>
                    <td className="px-4 py-4 text-gray-800 font-medium">{agency.name}</td>
                    <td className="px-4 py-4">
                      <div className="inline-flex items-center justify-center w-[38.06px] h-4 ">
                        <img
                          src={Level1Icon}
                          alt="Level 1"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-4 text-gray-800 font-medium">
                      {agency.diamonds}
                    </td>
                    <td className="px-4 py-4 text-gray-800 font-medium">{agency.beans}</td>
                    <td className="px-4 py-4 text-gray-800 font-medium">
                      {agency.coinSell}
                    </td>
                    <td className="px-4 py-4 text-gray-800 font-medium">
                      {agency.coinBuy}
                    </td>
                    <td className="px-4 py-4 text-gray-800 font-medium">
                      {agency.location}
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-[#79D49B]/59 to-[#25C962]/59">
                        <span className="text-green-700 text-xs font-medium font-medium">
                          {agency.status}
                        </span>
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
                        <Eye className="w-6 h-6 text-gray-600 relative z-10 " />
                        <div className="absolute inset-1 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 bg-black rounded-full "></div>
                        </div>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
