"use client";

import { Upload, Button, message, Row, Col } from "antd";
import useSWRMutation from "swr/mutation";
import { UploadOutlined } from "@ant-design/icons";
import { mutate } from "swr";

export default function ImageUpload() {
  const { trigger: createImage } = useSWRMutation(
    "/api/images",
    async (url, { arg }: { arg: File }) => {
      const formData = new FormData();
      formData.append("img", arg);
      const response = await fetch(url, {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Upload failed");
      }
      return response.json();
    }
  );

  const handleUpload = async (file: File) => {
    try {
      await createImage(file);
      mutate("/api/images");
      message.success("Image uploaded successfully!");
      return false;
    } catch (error) {
      message.error(error instanceof Error ? error.message : "Upload failed");
      return false;
    }
  };

  return (
    <Row justify="center" className="mb-4">
      <Upload
        beforeUpload={handleUpload}
        showUploadList={false}
        accept="image/*"
      >
        <Button icon={<UploadOutlined />}>Upload iamge</Button>
      </Upload>
    </Row>
  );
}
