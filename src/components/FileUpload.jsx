const FileUpload = ({ onUpload }) => {
  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowed = ["application/pdf", "image/png", "image/jpeg"];
    if (!allowed.includes(file.type)) {
      alert("Only PDF or Image files allowed");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be under 5MB");
      return;
    }

    onUpload(file.name);
  };

  return (
    <input
      type="file"
      onChange={handleChange}
      className="text-sm file:mr-2 file:px-3 file:py-1 file:rounded 
                 file:border file:bg-gray-100 hover:file:bg-gray-200 cursor-pointer"
    />
  );
};

export default FileUpload;
