import { Box, Heading, HStack, Image } from "@chakra-ui/react";
import { ColorModeButton } from "@/components/ui/color-mode";
import Me from "@/data/about";

const Topbar = () => {
  return (
    <HStack
      bg="bg"
      boxShadow={{ base: "sm", md: "none" }}
      alignItems="center"
      justifyContent="space-between"
      p={0}
      w="full"
      pos="fixed"
      zIndex="2"
    >
      <Box px={2}>
        <Image src="/favicon.svg" alt="Logo" objectFit="contain" width="5" />
      </Box>
      <Heading fontWeight="medium" size="sm">
        {Me.name}
      </Heading>
      <ColorModeButton size="xs" borderRadius={0} />
    </HStack>
  );
};

export default Topbar;
