import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy, faFilePen, faShare } from '@fortawesome/free-solid-svg-icons';
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { faTrash } from "@fortawesome/free-solid-svg-icons";



const Pastes = () => {
    const pastes = useSelector((state) => state.paste.pastes);
    const [searchTerm, setSearchTerm] = useState("");
    const dispatch = useDispatch();

    const filterData = pastes.filter(
        (paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    function handleDelete(pasteId) {
        dispatch(removeFromPastes(pasteId));
    }


    return (
        <div>
            <input
                className="p-2 rounded-2xl border border-gray-300 mt-8  w-[60rem] pl-6 h-11 ml-35"
                type="search"
                placeholder="search Here"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />


            <div className=" flex flex-col gap-5 mt-5 w-[62rem] pl-6 h-11 ml-28">
                {
                    filterData.length > 0 && filterData.map(
                        (paste) => {
                            return (
                                <div className="border rounded-2xl " key={paste?._id}
                                >
                                    <div className="text-3xl font-bold ml-15 mt-6">
                                        {paste.title}
                                    </div>
                                    <div className=" ml-15 mb-2">
                                        {paste.content}
                                    </div>
                                    <div className="flex items-center justify-center ml-80 ">

                                        <div className="flex flex-row gap-2 place-content-evenly -mt-30 pl-120">

                                            <button className="border border-gray-300 text-blue-500 hover:underline rounded  ">
                                                <a
                                                    href={`/?pasteId=${paste?._id}`}>
                                                    <FontAwesomeIcon
                                                        icon={faFilePen}
                                                        className="text-gray-500 text-[1.5rem] hover:text-blue-700 cursor-pointer"
                                                    />
                                                </a>

                                            </button>
                                            <button className="border border-gray-300 p-1 text-blue-500 hover:underline">
                                                <a href={`/pastes/${paste?._id}`}>
                                                    <FontAwesomeIcon
                                                    icon={faEye}
                                                    className="text-gray-500 text-[1.5rem] hover:text-blue-700 cursor-pointer"
                                                    />

                                                </a>

                                            </button>
                                            <button onClick={() => handleDelete(paste?._id)} className="border border-gray-300 p-1 text-blue-500 hover:underline">
                                               
                                                <FontAwesomeIcon
                                                icon={faTrash}
                                                className="text-gray-500 text-[1.5rem] hover:text-blue-700 cursor-pointer"
                                                />
                                            </button>
                                            <button onClick={() => {
                                                navigator.clipboard.writeText(paste?.content)
                                                toast.success("Copied to Clipboard")
                                            }} className="border border-gray-300 p-1 text-blue-500 hover:underline ">
                                                <FontAwesomeIcon
                                                icon={faCopy}
                                                className="text-gray-500 text-[1.5rem] hover:text-blue-700 cursor-pointer"
                                                />
                                            </button>
                                            <button onClick={() => {
                                                const link = `${window.location.origin}/paste/${paste.id}`;
                                                navigator.clipboard.writeText(link);
                                                toast.success("Link copied!");
                                            }} className="text-blue-500 hover:underline border border-gray-300 p-1">
                                                <FontAwesomeIcon
                                                icon={faShare}
                                                className="text-gray-500 text-[1.5rem] hover:text-blue-700 cursor-pointer"
                                                />
                                            </button>

                                        </div>

                                        <div
                                            className="pr-60"
                                        >
                                            {paste.createdAt}
                                        </div>
                                    </div>

                                </div>



                            )

                        }

                    )
                }
            </div>

        </div>
    )
}
export default Pastes;