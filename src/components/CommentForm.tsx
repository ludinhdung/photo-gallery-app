"use client";

import { Input, Button, Form, message } from "antd";
import useSWRMutation from "swr/mutation";
import { mutate } from "swr";

interface CommentFormProps {
  imageId: number;
}

async function postComment(
  url: string,
  { arg }: { arg: { imageId: number; text: string } }
) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(arg),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to post comment");
  }

  return response.json();
}

export default function CommentForm({ imageId }: CommentFormProps) {
  const [form] = Form.useForm();
  const { trigger, isMutating } = useSWRMutation("/api/comments", postComment);

  const handleSubmit = async (values: { text: string }) => {
    try {
      await trigger({
        imageId,
        text: values.text,
      });
      message.success("Comment posted!");
      form.resetFields();
      mutate("/api/images");
    } catch (error) {
      message.error(
        error instanceof Error ? error.message : "Failed to post comment"
      );
    }
  };

  return (
    <Form form={form} onFinish={handleSubmit}>
      <Form.Item
        name="text"
        rules={[{ required: true, message: "Please enter a comment" }]}
        className="mb-2"
      >
        <Input.TextArea
          cols={96}
          placeholder="Write a comment..."
          style={{ resize: "none" }}
        />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={isMutating}>
          Post
        </Button>
      </Form.Item>
    </Form>
  );
}
