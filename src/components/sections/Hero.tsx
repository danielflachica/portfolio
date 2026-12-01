import {
  Box,
  Heading,
  VStack,
  Text,
  ButtonGroup,
  Button,
  Flex,
  HStack,
  Image,
  type FlexProps,
} from "@chakra-ui/react";
import { FaSquareGithub, FaLinkedin, FaLocationArrow } from "react-icons/fa6";
import { HERO_MOBILE_MT } from "@/constants/layout";
import Typewriter, { type Options } from "typewriter-effect";
import Middot from "../Middot";
import IconLink from "../IconLink";
import Me from "@/data/about";
import Links from "@/data/links";
import hero700 from "@/assets/hero-700.webp";
import hero1000 from "@/assets/hero-1000.webp";
import hero1400 from "@/assets/hero-1400.webp";
import { heroGradient } from "@/constants/hero";

const Hero = ({ ...flexProps }: FlexProps) => {
  const twConfig: Options = {
    strings: Me.taglines,
    autoStart: true,
    loop: true,
    cursor: "_",
  };

  return (
    <Flex
      direction="column"
      alignItems="center"
      justifyContent="start"
      w="full"
      pos="fixed"
      bg={{
        base: {
          _light: heroGradient("80% 100%", "50% 115%", "a50", "a70"),
          _dark: heroGradient("80% 100%", "50% 115%", "a10", "a0"),
        },
        md: {
          _light: heroGradient("60% 100%", "65% 65%", "a50", "a70"),
          _dark: heroGradient("60% 100%", "65% 65%", "a10", "a0"),
        },
      }}
      {...flexProps}
    >
      <Flex
        flex="1"
        direction={{ base: "column", md: "row" }}
        px={{ base: 5, md: 20, xl: 80 }}
      >
        <VStack
          align={{ base: "center", md: "flex-start" }}
          justifyContent={{ base: "flex-start", md: "center" }}
          flex="1"
          mt={{ base: HERO_MOBILE_MT, md: 0 }}
          gap={8}
        >
          <Heading fontWeight="black" size={{ base: "5xl", md: "6xl" }}>
            Hi! I'm {Me.name.split(" ")[0]}
          </Heading>
          <Typewriter options={twConfig} />
          <Text textAlign={{ base: "center", md: "left" }}>
            Full-stack developer with {new Date().getFullYear() - 2018} years of
            experience turning client requirements into production-ready web
            apps, from small-scale CRMs to enterprise-grade healthcare systems.
          </Text>
          <ButtonGroup
            colorPalette="primary"
            flexDirection={{ base: "column", sm: "row" }}
            gap={3}
          >
            <Button asChild>
              <a href="#projects">View my Work</a>
            </Button>
            <Button
              asChild
              variant="outline"
              borderColor="primary.a30"
              _hover={{ bg: "none", color: "fg" }}
            >
              <a
                href="https://drive.google.com/file/d/1fFNHQwsPhSAGqG-mfOku_VbpA6RqUp8G/view?usp=sharing"
                target="_blank"
              >
                Download CV
              </a>
            </Button>
          </ButtonGroup>
          <HStack color="fg.muted" gap={3}>
            <Text display="inline-flex" alignItems="center" gap={2}>
              <FaLocationArrow /> {Me.location}
            </Text>
            <Middot />
            <ButtonGroup gap={2}>
              <IconLink
                icon={FaSquareGithub}
                href={Links.github.profile}
                iconSize="18px"
                target="_blank"
                tooltip="GitHub"
              />
              <IconLink
                icon={FaLinkedin}
                href={Links.linkedin}
                iconSize="18px"
                target="_blank"
                tooltip="LinkedIn"
              />
            </ButtonGroup>
          </HStack>
        </VStack>

        <Box flex="1" pos="relative">
          <Image
            src={hero1000}
            srcSet={`${hero700} 700w, ${hero1000} 1000w, ${hero1400} 1400w`}
            // rendered width ≈ height × (1400/1984): 28vh on mobile, 49vh on md+
            sizes="(min-width: 768px) 49vh, 28vh"
            fetchPriority="high"
            decoding="async"
            alt={Me.name}
            pos="absolute"
            bottom="0"
            right={{ base: "50%", md: 0 }}
            transform={{ base: "translateX(50%)", md: "none" }}
            height={{ base: "40dvh", md: "70dvh" }}
            zIndex="-1"
          />
        </Box>
      </Flex>
    </Flex>
  );
};

export default Hero;
