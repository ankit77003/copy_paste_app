import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const ViewPastes = () => {
    const { id } = useParams();
    const allPaste = useSelector((state) => state.paste.pastes);
    const paste = allPaste.find((p) => p._id === id);

    if (!paste) {
        return <p className="text-red-500 mt-4">Paste not found!</p>;
    }

    return (
        <div>
            <div className="flex flex-row gap-8 place-content-between">
                <input
                    className="p-2 rounded-2xl border border-gray-300 mt-8 ml-28 w-[62rem] pl-6"
                    type="text"
                    value={paste.title}
                    readOnly
                    disabled
                    style={{ cursor: "not-allowed" }}
                />
            </div>
            <div>
                <textarea
                    className="border border-gray-300 p-2 rounded-2xl mt-8  ml-28 w-[62rem] min-w-[500px] p-8"
                    value={paste.content}
                    readOnly
                    disabled
                    style={{ cursor: "not-allowed" }}
                    rows={20}
                />
            </div>
        </div>
    );
};

export default ViewPastes;
