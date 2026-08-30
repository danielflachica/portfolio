import { CodeBlock, HStack, Image, Text } from "@chakra-ui/react";
import { useColorMode } from "@/components/ui/color-mode";
import { shikiAdapter } from "@/lib/shikiAdapter";
import Me from "@/data/about";
import Links from "@/data/links";

const Footer = () => {
  const { colorMode } = useColorMode();

  return (
    <HStack
      color="fg.subtle"
      bg="bg"
      justifyContent="center"
      p={4}
      pos="relative"
      gap={4}
      zIndex="1"
    >
      <Text fontSize="md">&copy; {new Date().getFullYear()}</Text>

      <Image src="/favicon.svg" alt="Logo" objectFit="contain" width="5" />

      <a href={Links.github.project} target="_blank">
        <CodeBlock.AdapterProvider value={shikiAdapter}>
          <CodeBlock.Root
            code={`<${Me.username} />`}
            bg="none"
            border={0}
            borderRadius={0}
            language="javascript"
            meta={{ colorScheme: colorMode }}
          >
            <CodeBlock.Content borderRadius={0}>
              <CodeBlock.Code>
                <CodeBlock.CodeText p={0} />
              </CodeBlock.Code>
            </CodeBlock.Content>
          </CodeBlock.Root>
        </CodeBlock.AdapterProvider>
      </a>
    </HStack>
  );
};

export default Footer;
