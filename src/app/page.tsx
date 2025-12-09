import ImageUpload from "@/components/ImageUpload";
import ImageGallery from "@/components/ImageGallery";
import Title from "antd/es/typography/Title";
import { Row, Col, Flex } from "antd";

export default function Home() {
  return (
    <Flex vertical>
      <Title className="text-center">Photo Gallery</Title>
      <ImageUpload />
      <ImageGallery />
    </Flex>
  );
}
