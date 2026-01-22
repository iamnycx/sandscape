"use client";

import { FileUpload } from "@/components/ui/file-upload";
import axios from "axios";
import { useState } from "react";
import { toast } from "sonner";

export default function Anal() {
  const [files, setFiles] = useState<File[]>([]);

  const uploadFile = async () => {
    try {
      await axios.post("http://127.0.0.1:8080/image/", {
        file: files[0],
      });
      toast.success("Image Uploaded Successfully");
      setFiles([]);
    } catch (error) {
      toast.error("Failed to upload the image");
    }
  };

  const handleFileUpload = () => {
    uploadFile();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl">Sand Analysis</h1>
      <div className="flex justify-center items-center">
        <div>
          <FileUpload onChange={handleFileUpload} />
        </div>
      </div>
    </div>
  );
}
