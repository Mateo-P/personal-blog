import type { Metadata } from "next";
import {
  Box,
  Button,
  Container,
  Heading,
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
  title: "PerezMarin LLC",
  description: "Software engineering, forward-deployed engineering & investments.",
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
      "PerezMarin LLC builds and deploys production software for ambitious teams, and holds long-term investments.",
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
          "Long-term holding company for PerezMarin ventures and investments.",
      },
    ],
  },
  contact: {
    title: "Let's talk",
    subtitle: "Tell us about your project and we'll get back within a couple of days.",
  },
};

export default function PerezMarin() {
  const { hero, services, contact } = data;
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
          PerezMarin LLC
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
          © {new Date().getFullYear()} PerezMarin LLC
        </Text>
      </Container>
    </Box>
  );
}
