import { Image, type ImageProps } from "@chakra-ui/react";
import avatarImg from "@/assets/avatar.webp";
import Me from "@/data/about";

const Avatar = ({ ...imageProps }: ImageProps) => {
  return (
    <Image
      src={avatarImg}
      alt={Me.name}
      boxSize="5"
      borderRadius="full"
      borderWidth="1px"
      borderColor="border"
      objectFit="cover"
      {...imageProps}
    />
  );
};

export default Avatar;
