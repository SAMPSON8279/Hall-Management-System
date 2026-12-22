
import { useRef, useState } from 'react';
import '../IssueComplaint.css';

export function IssueComplaint() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Electricity(Utility)');
  const [photo, setPhoto] = useState<File | null>(null);

  const uploadInput = useRef<HTMLInputElement>(null);
  const cameraInput = useRef<HTMLInputElement>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    console.log({
      title,
      description,
      category,
      photo
    });
  }

  function handleSaveDraft() {
    localStorage.setItem(
      'complaintDraft',
      JSON.stringify({ title, description, category })
    );
    alert('Draft saved!');
  }

  return (
    <main className="issue-page">
      <div className="issue-heading">
        <h1>My complaints</h1>
        <button className="issue-add-button" type="button">+</button>
      </div>

      <h2 className="form-heading">Complaint form</h2>

      <form className="complaint-form" onSubmit={handleSubmit}>
        <div className="form-fields">
          <label htmlFor="complaint-title">Request Title:</label>
          <input
            id="complaint-title"
            type="text"
            placeholder="Enter complaint title ...eg: Broken bed"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label htmlFor="complaint-description">Description:</label>
          <textarea
            id="complaint-description"
            placeholder="Enter complaint description ......&#10;eg: My bed has one weak leg and&#10;might break soon"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <label htmlFor="complaint-category">Category:</label>
          <select
            id="complaint-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Furniture</option>
            <option>Electricity(Utility)</option>
            <option>Water(Utility)</option>
            <option>Room General</option>
            <option>Other</option>
          </select>
        </div>

        <div className="upload-panel">
          <div className="upload-icon">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path
                d="M12 29a8 8 0 0 1 1-16 12 12 0 0 1 23 4 7 7 0 0 1 0 14h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M24 37V22m-6 6 6-6 6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className="upload-title">Upload business photos and menus</p>
          <p className="upload-description">
            PNG, JPG, or snap with phone camera (max 5MB)
          </p>

          <input
            ref={cameraInput}
            type="file"
            accept="image/*"
            capture="environment"
            hidden
            onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
          />

          <input
            ref={uploadInput}
            type="file"
            accept="image/png,image/jpeg"
            hidden
            onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
          />

          <div className="upload-buttons">
            <button
              type="button"
              onClick={() => cameraInput.current?.click()}
            >
              Camera
            </button>

            <button
              type="button"
              onClick={() => uploadInput.current?.click()}
            >
              upload
            </button>
          </div>

          {photo && <p className="selected-photo">{photo.name}</p>}
        </div>

        <div className="form-actions">
          <button className="submit-button" type="submit">
            Submit
          </button>

          <button
            className="draft-button"
            type="button"
            onClick={handleSaveDraft}
          >
            Save Draft
          </button>
        </div>
      </form>
    </main>
  );
}
