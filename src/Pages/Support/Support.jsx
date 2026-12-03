import { useState, useRef } from "react"
import "./Support.css"

import Header from "../../components/Header/Header.jsx"
import Footer from "../../components/Footer/Footer.jsx"
import NavBar from "../../components/NavBar/NavBar"
import Arrow from "../../assets/arrow.svg"
import X from "../../assets/X.svg"


export default function Support() {
    /* category dropdown usestates */
    const [category, setCategory] = useState("other")
    const [isOpen, setIsOpen] = useState(false)
    const [rotation, setRotation] = useState(0)

    /* usestates and useref for attachment feature */
    const [files, setFiles] = useState([])
    const [isDragging, setIsDragging] = useState(false)
    const fileInputRef = useRef(null)

    const toggleDropdown = () => {  /* rotates icon and drops down the menu */
        setIsOpen(!isOpen)
        setRotation((r) => r + 180)
    }

    const closeDropdown = () => {
        if (isOpen) {            /* rotates icon and closes the menu */
            setIsOpen(false)
            setRotation((r) => r + 180)
        }
    }

    /* file handling + drag and drop functions below */

    const addFiles = (newFiles) => {
        const fileArray = Array.from(newFiles)
        setFiles((prev) => [...prev, ...fileArray])
    }

    const handleFileChange = (e) => {
        if (e.target.files?.length) {
            addFiles(e.target.files)
            e.target.value = "" // allows reselecting the same file if deleted
        }
    }

    const handleDragOver = (e) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = () => {
        setIsDragging(false)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setIsDragging(false)
        if (e.dataTransfer.files?.length) {
            addFiles(e.dataTransfer.files)
        }
    }

    const removeFile = (indexToRemove) => {
        setFiles((prev) => prev.filter((_, index) => index !== indexToRemove))
    }

    return (
        <>
            <Header />
            <div className="support-body">
                <NavBar />
                <div className="support-container">
                    <form className="support">
                        <h1 className="title">Support</h1>
                        <label for="email">Email:</label>
                        <input
                            className="text-input"
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Example@gmail.com"
                            required
                        />

                        <label>Category:</label>
                        <div className="drop-wrapper">
                            <select
                                className="drop-down"
                                id="category"
                                value={category}
                                /* changes to true/false based on previous value */
                                onMouseDown={toggleDropdown}
                                /* if dropdown is not selected (user clicks out) value is false */
                                onBlur={closeDropdown}
                                onChange={(e) => {
                                    setCategory(e.target.value)
                                    closeDropdown()
                                }}
                            >

                                <option value="other">Other</option>
                                <option value="anotherskillissue">another skill issue</option>
                            </select>
                            <div className="custom-arrow">
                                {/* if isopen = true, its read as "drop-down open" which triggers
                                the .drop-arrow.open css rule */}
                                <img
                                    className="drop-arrow"
                                    src={Arrow}
                                    style={{ transform: `rotate(${rotation}deg)` }}
                                />
                            </div>
                        </div>

                        <label for="description">Description:</label>
                        <textarea
                            className="text-input"
                            type="description"
                            id="description"
                            name="description"
                            placeholder="Describe the issue you are facing"
                            required
                        />
                        <label for="attachments">Attachments:</label>

                        <div className={`dropzone-container ${isDragging ? "dragging" : ""}`}>
                            <div  /* drag and drop section */
                                className={`dropzone ${isDragging ? "dragging" : ""}`}
                                onClick={() => fileInputRef.current.click()}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                            >
                                <p>
                                    {isDragging
                                        ? "Drop files here..."
                                        : "Drag & drop files here, or click to browse"}
                                </p>
                                <input      /* making the div a clickable file inserter */
                                    className="attachments"
                                    id="attachments"
                                    type="file"
                                    multiple
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    style={{ display: "none" }}
                                />

                            </div>
                        </div>

                        {/* removable list rendered below */}
                        {files.length > 0 && (
                            <ul className="attachment-list">
                                {files.map((file, index) => (
                                    <div key={`${file.name}-${index}`} className="attachment-item">
                                        <span>
                                            {file.name}
                                        </span>
                                        <button
                                            type="button"
                                            className="remove-attachment"
                                            onClick={() => removeFile(index)}
                                        >
                                            <img className="x" src={X} />
                                        </button>
                                    </div>
                                ))}
                            </ul>
                        )}

                        <button className="form-submit">
                            <h3>Send Request</h3>
                        </button>

                    </form>
                </div>
                <div className="width-placeholder" />
            </div >
            <Footer />
        </>
    )
}