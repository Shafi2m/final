import { useState, useRef } from "react";
import "./Helpform.css";
export default function Helpform() {

    const [category, setCategory] = useState("");
    const [files, setFiles] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const fileInputRef = useRef(null);
    {/* filter to files for validation*/ }
    const addFiles = (newFiles) => {
        const fileArray = Array.from(newFiles).filter(file =>
            file.type === "image/jpeg" || file.type === "image/png"
        );
        setFiles(prev => [...prev, ...fileArray]);
    };

    const handleFileChange = (e) => {
        if (e.target.files?.length) {
            addFiles(e.target.files);
            e.target.value = "";
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files?.length) {
            addFiles(e.dataTransfer.files);
        }
    };

    const removeFile = (indexToRemove) => {
        setFiles(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    // reactive confirm button 

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (

        <div className="helpform-body">
            <header className='header'>
                <p>Help & Support</p>
            </header>
            <div className="helpform-container">
                <form className="helpform" onSubmit={handleSubmit}>
                    <div className="helpform-heading">
                        <h3>Help & Support</h3>
                        <h3>Form</h3>
                    </div>

                    <input className="helpform-input" type="email" name="email" placeholder="Confirm@email.com" required />
                    <div className="helpform-dropdown-wrapper">
                        <select className="helpform-dropdown" value={category} onChange={(e) => setCategory(e.target.value)} required >
                            <option value="" disabled>Category</option>
                            <option value="other">Other</option>
                            <option value="technical">Technical Issue</option>
                            <option value="account">Account Issue</option>
                            <option value="another">Another Skill Issue</option>
                        </select>

                        <span className="helpform-arrow"></span>
                    </div>
                    <textarea className="helpform-description" name="description" placeholder="Please describe the issue you are facing include any relevant information..." required />
                    <div
                        className={`helpform-dropzone ${isDragging ? "dragging" : ""}`}
                        onClick={() => fileInputRef.current.click()}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop} >
                        <p>
                            {isDragging ? "Drop files here..." : "add screen shots or pictures of the error or problem"}
                            <br />
                            jpg or png
                        </p>
                        <input type="file" accept="image/jpeg,image/png" multiple ref={fileInputRef} onChange={handleFileChange} style={{ display: "none" }} />
                        <button type="button" className="helpform-attach-button" onClick={(e) => { e.stopPropagation(); fileInputRef.current.click(); }} >
                            {/* Link Logo */}
                        </button>
                    </div>

                    {files.length > 0 && (
                        <ul className="helpform-file-list">
                            {files.map((file, index) => (
                                <li key={`${file.name}-${index}`}>
                                    <span>{file.name}</span>
                                    <button type="button" onClick={() => removeFile(index)} > x </button>
                                </li>
                            ))}
                        </ul>
                    )}
                    <button type="submit" className="helpform-confirm" > {submitted ? "Submitted!" : "Confirm"} </button>

                </form>

            </div>

        </div>
    );
}
