import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPaste } from "../redux/pasteSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";


const Home = () => {
    const [title, setTitle] = useState("");
    const [value, setValue] = useState("");
    const [searchParams, setSearchParams] = useSearchParams("");
    const pasteId = searchParams.get("pasteId");
    const dispatch = useDispatch();
    const allPaste = useSelector((state) => state.paste.pastes)

    useEffect(() => {
        if (pasteId && allPaste.length > 0) {
            const paste = allPaste.find((p) => p._id === pasteId);

            if (paste) {
                setTitle(paste.title ?? "");    // ✅ never undefined
                setValue(paste.content ?? "");
            } else {
                setTitle("");                   // ✅ if not found, clear fields
                setValue("");
            }
        } else {
            setTitle("");
            setValue("");
        }
    }, [pasteId, allPaste]);


    function createPase() {
        const paste = {
            title: title.trim() === "" ? "Untitled" : title,
            content: value,
            _id: pasteId || Date.now().toString(36),
            createdAt: new Date().toISOString(),
        }

        if (pasteId) {
            //update
            dispatch(updateToPaste(paste));
        }
        else {
            //created
            dispatch(addToPastes(paste));
        }
        setTitle('');
        setValue('');
        setSearchParams({ pasteId: paste._id });

    }
    return (
        <div>
            <div className="flex flex-row gap-6 justify-center">
                <input
                    className="p-2 rounded-2xl border border-gray-300 mt-8  w-[50rem] pl-6 h-11"
                    type="text"
                    placeholder="Enter the detail"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button
                    onClick={createPase}
                    className="border border-gray-300 p-2 rounded-2xl h-11 mt-8 w-40 hover:bg-[#e9f5db] hover:text-black hover:underline cursor-pointer ransform transition-transform duration-300 hover:translate-x-2 hover:shadow-lg transition-all duration-200 hover:border-[#e9f5db]">
                    {
                        pasteId ? "update Paste" : "Create My Paste"
                    }
                </button>
            </div>
            <div className=" ml-36 rounded-2xl rounded-b-none mt-6 w-[61.5rem] p-1 border border-b-0 border-gray-300">
                <div className="flex flex-row  ">
                    <div className="relative group bg-red-500 h-3.5 w-3.5 rounded-full mt-1 ml-3 hover:bg-red-400  flex items-center justify-center hover:cursor-pointer">
                        <span className="absolute text-black text-[15px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ">
                            &times;
                        </span>

                    </div>
                    <div className="bg-yellow-500 h-3.5 w-3.5 rounded-full mt-1 ml-3 hover:bg-yellow-400 cursor-pointer">

                    </div>
                    <div className="relative group bg-green-500 h-3.5 w-3.5 rounded-full mt-1 ml-3 hover:bg-green-400 flex items-center justify-center cursor-pointer">
                        <span className="text-black text-[15px] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            &minus;
                        </span>

                    </div>
                    <div className="ml-[53rem]"> 
                      
                        <FontAwesomeIcon icon={faCopy}
                           />
                    </div>
                </div>


            </div>
            <div>
                <textarea
                    className="border border-gray-300 p-2 rounded-2xl rounded-t-none  min-w-[61.5rem] p-8 ml-36 "
                    value={value}
                    placeholder="Write Your Content Here...."
                    onChange={(e) => setValue(e.target.value)}
                    rows={20}
                />
            </div>
        </div>
    );
};

export default Home;