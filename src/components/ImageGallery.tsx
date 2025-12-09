"use client";

import useSWR from "swr";
import { Spin, Empty, Alert, Row, Col, Typography, Space, Flex } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import Image from "next/image";
import CommentForm from "./CommentForm";

interface Comment {
  text: string;
}

interface Image {
  id: number;
  url: string;
  createdAt: string;
  comments: Comment[];
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ImageGallery() {
  const { data, error, isLoading } = useSWR<Image[]>("/api/images", fetcher);

  if (isLoading) {
    return <Spin indicator={<LoadingOutlined spin />} size="large" />;
  }

  if (error) {
    return <Alert title="Failed to load images" type="error" />;
  }

  if (!data || data.length === 0) {
    return <Empty description="No images yet. Upload one to get started!" />;
  }

  return (
    <Row justify="center">
      <Col style={{ maxWidth: "672px", width: "100%" }}>
        <Row gutter={[0, 32]}>
          {data.map((image) => (
            <Col key={image.id} span={24}>
              <div className="bg-gray-100 rounded">
                <Row>
                  <Col span={24}>
                    <Image
                      src={image.url}
                      alt={`Image ${image.id}`}
                      width={800}
                      height={450}
                    />
                  </Col>
                </Row>

                <Space vertical className="p-4">
                  <Typography.Text italic>
                    {new Date(image.createdAt).toLocaleDateString()}
                  </Typography.Text>

                  {image.comments && image.comments.length > 0 && (
                    <Flex vertical>
                      {image.comments.map((comment, idx) => (
                        <Typography.Paragraph key={idx}>
                          {comment.text}
                        </Typography.Paragraph>
                      ))}
                    </Flex>
                  )}

                  <CommentForm imageId={image.id} />
                </Space>
              </div>
            </Col>
          ))}
        </Row>
      </Col>
    </Row>
  );
}
