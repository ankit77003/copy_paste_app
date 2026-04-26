import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPaste } from "../redux/pasteSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";

const Home = () => {
    const [title, setTitle] = useState("");
    const [value, setValue] = useState("");
    const [searchParams, setSearchParams] = useSearchParams("");
    const [saveStatus, setSaveStatus] = useState(""); // "saving..." | "saved!" | ""
    const pasteId = searchParams.get("pasteId");
    const dispatch = useDispatch();
    const allPaste = useSelector((state) => state.paste.pastes);
    const autoSaveTimer = useRef(null);
    const isFirstLoad = useRef(true);

    useEffect(() => {
        if (pasteId && allPaste.length > 0) {
            const paste = allPaste.find((p) => p._id === pasteId);
            if (paste) {
                setTitle(paste.title ?? "");
                setValue(paste.content ?? "");
            } else {
                setTitle("");
                setValue("");
            }
        } else {
            setTitle("");
            setValue("");
        }
        isFirstLoad.current = true; // reset on paste change
    }, [pasteId, allPaste]);

    // Auto-save effect — triggers on title or value change
    useEffect(() => {
        // Skip auto-save on very first load
        if (isFirstLoad.current) {
            isFirstLoad.current = false;
            return;
        }

        // Only auto-save if we're editing an existing paste
        if (!pasteId) return;

        setSaveStatus("saving...");

        // Debounce: wait 1.5s after user stops typing
        clearTimeout(autoSaveTimer.current);
        autoSaveTimer.current = setTimeout(() => {
            const paste = {
                title: title.trim() === "" ? "Untitled" : title,
                content: value,
                _id: pasteId,
                createdAt: new Date().toISOString(),
            };
            dispatch(updateToPaste(paste));
            setSaveStatus("saved!");
            setTimeout(() => setSaveStatus(""), 2000);
        }, 1500);

        return () => clearTimeout(autoSaveTimer.current);
    }, [title, value]);

    function createPase() {
        const paste = {
            title: title.trim() === "" ? "Untitled" : title,
            content: value,
            _id: pasteId || Date.now().toString(36),
            createdAt: new Date().toISOString(),
        };
        if (pasteId) {
            dispatch(updateToPaste(paste));
        } else {
            dispatch(addToPastes(paste));
        }
        setTitle("");
        setValue("");
        setSearchParams({ pasteId: paste._id });
        setSaveStatus("");
    }

    const lines = value === "" ? [""] : value.split("\n");

    const isChecked = (line) => line.startsWith("- [x] ");
    const isCheckbox = (line) => line.startsWith("- [ ] ") || line.startsWith("- [x] ");
    const getLineText = (line) => line.replace(/^- \[.\] /, "");

    const toggleCheck = (i) => {
        const updated = [...lines];
        if (updated[i].startsWith("- [x] ")) {
            updated[i] = updated[i].replace("- [x] ", "- [ ] ");
        } else if (updated[i].startsWith("- [ ] ")) {
            updated[i] = updated[i].replace("- [ ] ", "- [x] ");
        } else {
            updated[i] = "- [x] " + updated[i];
        }
        setValue(updated.join("\n"));
    };

    const handleLineChange = (i, newText) => {
        const updated = [...lines];
        const prefix = isChecked(lines[i]) ? "- [x] " : isCheckbox(lines[i]) ? "- [ ] " : "";
        updated[i] = prefix + newText;
        setValue(updated.join("\n"));
    };

    const handleKeyDown = (e, i) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const updated = [...lines];
            updated.splice(i + 1, 0, "");
            setValue(updated.join("\n"));
            setTimeout(() => {
                document.getElementById(`line-${i + 1}`)?.focus();
            }, 0);
        }
        if (e.key === "Backspace" && lines[i] === "" && lines.length > 1) {
            e.preventDefault();
            const updated = [...lines];
            updated.splice(i, 1);
            setValue(updated.join("\n"));
            setTimeout(() => {
                document.getElementById(`line-${i - 1}`)?.focus();
            }, 0);
        }
        if (e.key === "Backspace" && (lines[i] === "- [ ] " || lines[i] === "- [x] ")) {
            e.preventDefault();
            const updated = [...lines];
            updated[i] = "";
            setValue(updated.join("\n"));
        }
    };

    return (
        <div>
            {/* Title + Button */}
            <div className="flex flex-row gap-6 justify-center">
                <input
                    className="p-2 rounded-2xl border border-gray-300 mt-8 w-[50rem] pl-6 h-11"
                    type="text"
                    placeholder="Enter the detail"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button
                    onClick={createPase}
                    className="border border-gray-300 p-2 rounded-2xl h-11 mt-8 w-40 hover:bg-[#e9f5db] hover:text-black hover:underline cursor-pointer transform transition-transform duration-300 hover:translate-x-2 hover:shadow-lg transition-all duration-200 hover:border-[#e9f5db]">
                    {pasteId ? "Update Paste" : "Create My Paste"}
                </button>
            </div>

            {/* Auto-save status */}
            {pasteId && saveStatus && (
                <div className="flex justify-center mt-2">
                    <span className={`text-xs px-3 py-1 rounded-full ${
                        saveStatus === "saved!"
                            ? "text-green-600 bg-green-50 border border-green-200"
                            : "text-gray-400 bg-gray-50 border border-gray-200"
                    }`}>
                        {saveStatus === "saved!" ? "✓ " : "⏳ "}{saveStatus}
                    </span>
                </div>
            )}

            {/* Top bar */}
            <div className="ml-36 rounded-2xl rounded-b-none mt-6 w-[61.5rem] p-1 border border-b-0 border-gray-300">
                <div className="flex flex-row items-center">
                    <div className="relative group bg-red-500 h-3.5 w-3.5 rounded-full mt-1 ml-3 hover:bg-red-400 flex items-center justify-center hover:cursor-pointer">
                        <span className="absolute text-black text-[15px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            &times;
                        </span>
                    </div>
                    <div className="bg-yellow-500 h-3.5 w-3.5 rounded-full mt-1 ml-3 hover:bg-yellow-400 cursor-pointer"></div>
                    <div className="relative group bg-green-500 h-3.5 w-3.5 rounded-full mt-1 ml-3 hover:bg-green-400 flex items-center justify-center cursor-pointer">
                        <span className="text-black text-[15px] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            &minus;
                        </span>
                    </div>
                    <div className="ml-auto flex items-center gap-3 mr-2">
                        <FontAwesomeIcon icon={faCopy} className="cursor-pointer hover:text-green-500 transition-colors duration-200" />
                    </div>
                </div>
            </div>

            {/* Line-by-line editor with checkboxes */}
            <div className="border border-gray-300 rounded-2xl rounded-t-none ml-36 w-[61.5rem] p-8 min-h-[30rem]">
                {lines.map((line, i) => (
                    <div key={i} className="flex items-center gap-3 py-1 group">
                        <input
                            type="checkbox"
                            checked={isChecked(line)}
                            onChange={() => toggleCheck(i)}
                            className="w-4 h-4 cursor-pointer accent-green-500 shrink-0"
                        />
                        <input
                            id={`line-${i}`}
                            type="text"
                            value={getLineText(line)}
                            onChange={(e) => handleLineChange(i, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, i)}
                            placeholder={i === 0 ? "Write your content here..." : ""}
                            className={`flex-1 outline-none bg-transparent text-sm ${
                                isChecked(line)
                                    ? "line-through text-gray-400"
                                    : "text-gray-800"
                            }`}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;