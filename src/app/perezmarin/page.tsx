import type { Metadata } from "next";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Image,
  Link,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuCode,
  LuLandmark,
  LuRocket,
} from "react-icons/lu";

export const metadata: Metadata = {
  metadataBase: new URL("https://perezmarin.co"),
  title: "PEREZMARIN LLC",
  description: "Software engineering, forward-deployed engineering & investments.",
  // brand assets in public/perezmarin-*, Geist Medium like sofia-landing's
  icons: {
    icon: [
      { url: "/perezmarin-icon.svg", type: "image/svg+xml" },
      { url: "/perezmarin-icon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/perezmarin-apple-icon.png",
  },
  openGraph: {
    title: "PEREZMARIN LLC",
    images: [{ url: "/perezmarin-og-2400x1260.png", width: 2400, height: 1260 }],
  },
};

const EMAIL = "contact@perezmarin.co";

// SoFia theme (sofia-landing/app/globals.css), dark only
const fg = "#ededed";
const muted = "#a1a1a1";
const heading = { fontWeight: 450, letterSpacing: "-0.055em", color: fg };
const pill = { rounded: "full", bg: fg, color: "#0a0a0a", h: 12, px: 7, fontSize: "md" };
const glass = {
  borderRadius: "0.75rem",
  background:
    "linear-gradient(135deg, rgb(255 255 255 / 0.1), rgb(255 255 255 / 0.03))",
  backdropFilter: "blur(20px) saturate(160%)",
  boxShadow:
    "inset 0 1px 0 rgb(255 255 255 / 0.25), inset 0 -1px 0 rgb(255 255 255 / 0.05), 0 10px 40px -10px rgb(0 0 0 / 0.6)",
};

const data = {
  hero: {
    title: "Software that ships. Capital that compounds.",
    subtitle:
      "PEREZMARIN LLC builds and deploys production software for ambitious teams, and holds long-term investments.",
  },
  services: {
    title: "What we do",
    subtitle: "Engineering services and a long-term holding company.",
    items: [
      {
        icon: LuCode,
        title: "Software Engineering",
        description:
          "Fullstack product builds from prototype to production: Next/React, Go, Django, AWS.",
      },
      {
        icon: LuRocket,
        title: "Forward-Deployed Engineering",
        description:
          "Embedding with your team to ship integrations and customer-facing solutions fast.",
      },
      {
        icon: LuLandmark,
        title: "Investments & Holdings",
        description:
          "Long-term holding company for PEREZMARIN ventures and investments.",
      },
    ],
  },
  partners: {
    title: "Partners",
    items: [
      { name: "SoFia", logo: "/partners/sofia.png" },
      { name: "Veho", logo: "/partners/veho.svg" },
      { name: "SpyCloud", logo: "/partners/spycloud.svg" },
      { name: "VMG Mechanical", logo: "/partners/vmg.svg" },
      { name: "HealthJoy", logo: "/partners/healthjoy.svg" },
    ],
  },
  contact: {
    title: "Let's talk",
    subtitle: "Tell us about your project and we'll get back within a couple of days.",
  },
};

export default function PerezMarin() {
  const { hero, services, partners, contact } = data;
  return (
    <Box
      minH="100vh"
      bg="#000"
      color={fg}
      fontFamily="var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif"
      backgroundImage="radial-gradient(60% 40% at 85% 5%, rgb(255 255 255 / 0.09), transparent 70%), radial-gradient(50% 35% at 5% 55%, rgb(255 255 255 / 0.05), transparent 70%)"
      backgroundAttachment="fixed"
    >
      <Container maxW="6xl" mx="auto" px={4}>
        <Text pt={8} fontWeight="medium">
          PEREZMARIN
        </Text>

        <Box as="section" py={{ base: 20, md: 28 }}>
          <Heading
            as="h1"
            {...heading}
            maxW="3xl"
            fontSize={{ base: "4xl", sm: "5xl", lg: "3.5rem" }}
            lineHeight={1.05}
            textWrap="balance"
          >
            {hero.title}
          </Heading>
          <Text mt={6} maxW="xl" fontSize="lg" color={muted}>
            {hero.subtitle}
          </Text>
          <Button asChild {...pill} mt={10}>
            <a href="#contact">
              Get in touch <LuArrowRight />
            </a>
          </Button>
          <Box mt={10} maxW="170px" borderTopWidth="1px" borderColor="#ffffff24" />
          <Link
            href="#services"
            mt={6}
            fontSize="sm"
            color={muted}
            _hover={{ color: fg }}
          >
            Investments & Holdings <LuArrowUpRight />
          </Link>
        </Box>

        <Box as="section" id="services" py={{ base: 24, md: 32 }}>
          <Box maxW="2xl" mx="auto" textAlign="center">
            <Heading as="h2" {...heading} fontSize={{ base: "3xl", sm: "2.625rem" }}>
              {services.title}
            </Heading>
            <Text mt={4} fontSize="lg" color={muted}>
              {services.subtitle}
            </Text>
          </Box>
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={6} maxW="5xl" mx="auto" mt={16}>
            {services.items.map(({ icon: Icon, title, description }) => (
              <Box key={title} {...glass} p={6}>
                <Box
                  boxSize={12}
                  bg="#1a1a1a"
                  rounded="lg"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  mb={4}
                >
                  <Icon size={24} />
                </Box>
                <Heading as="h3" fontSize="xl" fontWeight="semibold" color={fg}>
                  {title}
                </Heading>
                <Text mt={3} color={muted}>
                  {description}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Box>

        <Box as="section" id="partners" py={{ base: 16, md: 24 }} textAlign="center">
          <Heading as="h2" {...heading} fontSize={{ base: "3xl", sm: "2.625rem" }}>
            {partners.title}
          </Heading>
          {/* Marquee like SoFia's testimonials: the list is rendered 4x and the track slides -50% (keyframes in
              globals.css), so the loop is seamless. Pauses on hover; with reduced motion it becomes a manual scroller. */}
          <Box
            mt={12}
            overflow="hidden"
            maskImage="linear-gradient(to right, transparent, black 8%, black 92%, transparent)"
            _motionReduce={{ overflowX: "auto" }}
          >
            <Flex
              w="max-content"
              py={2}
              animation="marquee 40s linear infinite"
              _hover={{ animationPlayState: "paused" }}
              _motionReduce={{ animation: "none" }}
            >
              {[0, 1, 2, 3].map((copy) => (
                <Flex
                  key={copy}
                  aria-hidden={copy > 0}
                  align="center"
                  gap={{ base: 10, md: 16 }}
                  pr={{ base: 10, md: 16 }}
                >
                  {partners.items.map(({ name, logo }) => (
                    // logos come in mixed colors; render them gray, white on hover
                    <Image
                      key={name}
                      src={logo}
                      alt={copy > 0 ? "" : name}
                      // same box for every logo so wide and tall marks read the same size
                      h={{ base: 8, md: 10 }}
                      w={{ base: "110px", md: "140px" }}
                      flexShrink={0}
                      objectFit="contain"
                      cursor="pointer"
                      filter="brightness(0) invert(0.55)"
                      _hover={{ filter: "brightness(0) invert(1)" }}
                      transition="filter 0.3s"
                    />
                  ))}
                </Flex>
              ))}
            </Flex>
          </Box>
        </Box>

        <Box as="section" id="contact" py={{ base: 24, md: 32 }} textAlign="center">
          <Heading as="h2" {...heading} fontSize={{ base: "3xl", sm: "2.625rem" }}>
            {contact.title}
          </Heading>
          <Text mt={4} fontSize="lg" color={muted}>
            {contact.subtitle}
          </Text>
          <Button asChild {...pill} mt={10}>
            <a href={`mailto:${EMAIL}`}>
              {EMAIL} <LuArrowRight />
            </a>
          </Button>
        </Box>

        <Text py={8} fontSize="sm" color={muted} borderTopWidth="1px" borderColor="#ffffff24">
          © {new Date().getFullYear()} PEREZMARIN LLC
        </Text>
      </Container>
    </Box>
  );
}
